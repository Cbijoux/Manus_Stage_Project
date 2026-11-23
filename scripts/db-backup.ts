import { createConnection } from "mysql2/promise";
import {
  MAX_ENCRYPTED_BACKUP_BYTES,
  assertRestoreTargetAllowed,
  captureDatabaseSnapshot,
  createBackupObjectKey,
  decryptSnapshot,
  encryptSnapshot,
  restoreSnapshot,
  validatePassphrase,
  validateStorageKey,
} from "./db-backup-core";
import { storageGetSignedUrl, storagePut } from "../server/storage";

const HELP = `EduKont database backup utility

Commands:
  pnpm db:backup
      Capture a consistent database snapshot, encrypt it, and upload to private object storage.
  pnpm db:restore -- <object-key> --confirm-target "RESTORE <snapshot-id> INTO <database-name>"
      Restore into an empty target database. Non-local destinations also require
      --authorize-remote-target after separate authorization.
  pnpm db:restore -- <object-key> --confirm-target "RESTORE <snapshot-id> INTO <database-name>" --replace-existing
      Replace a non-empty destination only after separate approval and exact confirmation.
      Remote-target authorization does not replace the exact confirmation or this flag.

Required environment variables: DATABASE_URL and EDUKONT_BACKUP_ENCRYPTION_KEY.
The encryption key must contain at least 32 UTF-8 bytes. Never put it in command arguments.
`;

function requireEnvironment(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
}

function databaseUriWithSafeValueTypes(databaseUrl: string) {
  const uri = new URL(databaseUrl);
  uri.searchParams.set("dateStrings", "true");
  uri.searchParams.set("supportBigNumbers", "true");
  uri.searchParams.set("bigNumberStrings", "true");
  uri.searchParams.set("decimalNumbers", "false");
  uri.searchParams.set("multipleStatements", "false");
  return uri.toString();
}

async function readLimitedResponse(response: Response) {
  if (!response.ok || !response.body) throw new Error(`Backup download failed with HTTP ${response.status}`);
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_ENCRYPTED_BACKUP_BYTES) {
    throw new Error("Encrypted backup exceeds the supported size limit");
  }
  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_ENCRYPTED_BACKUP_BYTES) {
        await reader.cancel();
        throw new Error("Encrypted backup exceeds the supported size limit");
      }
      chunks.push(Buffer.from(value));
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks, total);
}

async function backup() {
  const databaseUrl = requireEnvironment("DATABASE_URL");
  const passphrase = requireEnvironment("EDUKONT_BACKUP_ENCRYPTION_KEY");
  validatePassphrase(passphrase);
  const connection = await createConnection(databaseUriWithSafeValueTypes(databaseUrl));
  try {
    const snapshot = await captureDatabaseSnapshot(connection);
    const encrypted = encryptSnapshot(snapshot, passphrase);
    const objectKey = createBackupObjectKey(new Date(snapshot.createdAt), snapshot.snapshotId);
    const uploaded = await storagePut(objectKey, encrypted, "application/octet-stream");
    const storedKey = validateStorageKey(uploaded.key);
    const verificationUrl = await storageGetSignedUrl(storedKey);
    const verificationResponse = await fetch(verificationUrl);
    const downloaded = await readLimitedResponse(verificationResponse);
    const verifiedSnapshot = decryptSnapshot(downloaded, passphrase);
    if (
      verifiedSnapshot.snapshotId !== snapshot.snapshotId ||
      verifiedSnapshot.schemaFingerprint !== snapshot.schemaFingerprint ||
      JSON.stringify(verifiedSnapshot) !== JSON.stringify(snapshot)
    ) {
      throw new Error("Uploaded backup did not match the source snapshot after download verification");
    }
    console.log(JSON.stringify({
      status: "backup_verified",
      snapshotId: snapshot.snapshotId,
      createdAt: snapshot.createdAt,
      databaseName: snapshot.databaseName,
      objectKey: storedKey,
      encryptedBytes: encrypted.length,
      tables: snapshot.tables.length,
      rows: snapshot.tables.reduce((sum, table) => sum + table.rows.length, 0),
      encryption: "AES-256-GCM / scrypt",
    }, null, 2));
  } finally {
    await connection.end();
  }
}

async function restore(args: string[]) {
  const objectKey = validateStorageKey(args[0] ?? "");
  let replaceExisting = false;
  let authorizeRemoteTarget = false;
  let confirmation: string | undefined;
  for (let index = 1; index < args.length; index += 1) {
    if (args[index] === "--replace-existing") {
      replaceExisting = true;
    } else if (args[index] === "--authorize-remote-target") {
      authorizeRemoteTarget = true;
    } else if (args[index] === "--confirm-target") {
      confirmation = args[index + 1];
      if (!confirmation) throw new Error("--confirm-target requires the exact restore confirmation string");
      index += 1;
    } else {
      throw new Error(`Unknown restore option: ${args[index]}`);
    }
  }
  const databaseUrl = requireEnvironment("DATABASE_URL");
  assertRestoreTargetAllowed(databaseUrl, authorizeRemoteTarget);
  const passphrase = requireEnvironment("EDUKONT_BACKUP_ENCRYPTION_KEY");
  validatePassphrase(passphrase);
  const signedUrl = await storageGetSignedUrl(objectKey);
  const response = await fetch(signedUrl);
  const encrypted = await readLimitedResponse(response);
  const snapshot = decryptSnapshot(encrypted, passphrase);
  const connection = await createConnection(databaseUriWithSafeValueTypes(databaseUrl));
  try {
    const result = await restoreSnapshot(connection, snapshot, { replaceExisting, confirmation });
    console.log(JSON.stringify({ status: "restore_verified", ...result }, null, 2));
  } finally {
    await connection.end();
  }
}

async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (!command || command === "--help" || command === "-h" || args.includes("--help") || args.includes("-h")) {
    console.log(HELP);
    return;
  }
  if (command === "backup") {
    if (args.length > 0) throw new Error("Backup does not accept positional arguments");
    await backup();
    return;
  }
  if (command === "restore") {
    if (args.length === 0) throw new Error("A backup object key is required for restore");
    await restore(args);
    return;
  }
  throw new Error(`Unknown command: ${command}\n\n${HELP}`);
}

if (process.argv[1]?.includes("db-backup")) {
  main().catch(error => {
    const message = error instanceof Error ? error.message : "Backup operation failed";
    console.error(`[EduKont backup] ${message}`);
    process.exitCode = 1;
  });
}
