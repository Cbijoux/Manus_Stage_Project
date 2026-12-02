import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomUUID,
  scryptSync,
} from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";

export const BACKUP_FORMAT = "edukont-mysql-backup" as const;
export const BACKUP_VERSION = 1 as const;
export const MAX_ENCRYPTED_BACKUP_BYTES = 256 * 1024 * 1024;
export const MAX_DECOMPRESSED_BACKUP_BYTES = 512 * 1024 * 1024;
export const REQUIRED_KEY_LENGTH = 32;
const KEY_BYTES = 32;
const SALT_BYTES = 16;
const IV_BYTES = 12;
const TAG_BYTES = 16;
const SCRYPT_N = 1 << 15;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const AAD = Buffer.from("EduKont managed database backup v1", "utf8");
const IDENTIFIER = /^[A-Za-z0-9_]+$/;

export type SerializedValue =
  | null
  | string
  | number
  | boolean
  | SerializedValue[]
  | { [key: string]: SerializedValue }
  | { __edukontBackupType: "buffer"; base64: string }
  | { __edukontBackupType: "bigint"; decimal: string }
  | { __edukontBackupType: "date"; iso: string };

export type BackupTable = {
  name: string;
  createSql: string;
  columns: string[];
  dependsOn: string[];
  rows: Record<string, SerializedValue>[];
};

export type DatabaseSnapshot = {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  snapshotId: string;
  createdAt: string;
  databaseName: string;
  schemaFingerprint: string;
  tables: BackupTable[];
};

type Queryable = {
  query(sql: string, values?: unknown[]): Promise<[unknown, unknown]>;
};

type BackupEnvelope = {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  algorithm: "aes-256-gcm";
  kdf: "scrypt";
  scrypt: { n: number; r: number; p: number };
  salt: string;
  iv: string;
  tag: string;
  ciphertext: string;
};

function rowsOf<T extends Record<string, unknown>>(result: unknown): T[] {
  if (!Array.isArray(result)) throw new Error("Unexpected MySQL result shape");
  return result as T[];
}

function assertIdentifier(value: string, description: string) {
  if (!IDENTIFIER.test(value)) throw new Error(`Invalid ${description} in backup`);
}

function quoteIdentifier(value: string) {
  assertIdentifier(value, "SQL identifier");
  return `\`${value}\``;
}

function serializeValue(value: unknown): SerializedValue {
  if (value === null || value === undefined) return null;
  if (Buffer.isBuffer(value)) {
    return { __edukontBackupType: "buffer", base64: value.toString("base64") };
  }
  if (value instanceof Date) {
    if (!Number.isFinite(value.getTime())) throw new Error("Invalid date found in database row");
    return { __edukontBackupType: "date", iso: value.toISOString() };
  }
  if (typeof value === "bigint") {
    return { __edukontBackupType: "bigint", decimal: value.toString(10) };
  }
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error("Non-finite number found in database row");
    return value;
  }
  if (Array.isArray(value)) return value.map(serializeValue);
  if (typeof value === "object") {
    const output: Record<string, SerializedValue> = {};
    for (const [key, nested] of Object.entries(value)) output[key] = serializeValue(nested);
    return output;
  }
  throw new Error("Unsupported value type in database row");
}

function reviveValue(value: SerializedValue): unknown {
  if (Array.isArray(value)) return value.map(reviveValue);
  if (value && typeof value === "object") {
    const record = value as Record<string, SerializedValue>;
    if (record.__edukontBackupType === "buffer") {
      const base64 = record.base64;
      if (typeof base64 !== "string" || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(base64)) {
        throw new Error("Invalid binary value in backup");
      }
      return Buffer.from(base64, "base64");
    }
    if (record.__edukontBackupType === "bigint") {
      const decimal = record.decimal;
      if (typeof decimal !== "string" || !/^-?\d+$/.test(decimal)) throw new Error("Invalid integer value in backup");
      return decimal;
    }
    if (record.__edukontBackupType === "date") {
      const iso = record.iso;
      if (typeof iso !== "string") throw new Error("Invalid date value in backup");
      const date = new Date(iso);
      if (!Number.isFinite(date.getTime())) throw new Error("Invalid date value in backup");
      return date;
    }
    const output: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value)) output[key] = reviveValue(nested);
    return output;
  }
  return value;
}

function normalizeCreateSql(sql: string) {
  return sql.replace(/\bAUTO_INCREMENT\s*=\s*\d+/gi, "AUTO_INCREMENT=<counter>").trim();
}

export function calculateSchemaFingerprint(tables: Pick<BackupTable, "name" | "createSql" | "columns" | "dependsOn">[]) {
  const stable = [...tables]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(table => ({
      name: table.name,
      createSql: normalizeCreateSql(table.createSql),
      columns: [...table.columns],
      dependsOn: [...table.dependsOn].sort(),
    }));
  return createHash("sha256").update(JSON.stringify(stable)).digest("hex");
}

export function validatePassphrase(passphrase: string | undefined): asserts passphrase is string {
  if (!passphrase || Buffer.byteLength(passphrase, "utf8") < REQUIRED_KEY_LENGTH) {
    throw new Error(`EDUKONT_BACKUP_ENCRYPTION_KEY must contain at least ${REQUIRED_KEY_LENGTH} UTF-8 bytes`);
  }
  if (Buffer.byteLength(passphrase, "utf8") > 4096) throw new Error("Backup key is too long");
}

export function assertRestoreTargetAllowed(databaseUrl: string, allowRemoteTarget = false) {
  let uri: URL;
  try {
    uri = new URL(databaseUrl);
  } catch {
    throw new Error("DATABASE_URL must be a valid MySQL connection URL");
  }
  if (uri.protocol !== "mysql:" && uri.protocol !== "mariadb:") {
    throw new Error("DATABASE_URL must use the MySQL or MariaDB protocol");
  }
  const hostname = uri.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (["localhost", "127.0.0.1", "::1"].includes(hostname)) return;
  if (!allowRemoteTarget) {
    throw new Error("Restore to a non-local database is blocked by default; use --authorize-remote-target only after separate authorization");
  }
}

export function createDatabaseSnapshot(input: Omit<DatabaseSnapshot, "format" | "version" | "snapshotId" | "schemaFingerprint"> & { snapshotId?: string }) {
  const tables = input.tables.map(table => ({
    ...table,
    name: table.name,
    columns: [...table.columns],
    dependsOn: [...table.dependsOn].sort(),
  }));
  const snapshot: DatabaseSnapshot = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    snapshotId: input.snapshotId ?? randomUUID(),
    createdAt: input.createdAt,
    databaseName: input.databaseName,
    schemaFingerprint: calculateSchemaFingerprint(tables),
    tables,
  };
  validateDatabaseSnapshot(snapshot);
  return snapshot;
}

export function validateDatabaseSnapshot(value: unknown): asserts value is DatabaseSnapshot {
  if (!value || typeof value !== "object") throw new Error("Invalid backup snapshot");
  const snapshot = value as Partial<DatabaseSnapshot>;
  if (snapshot.format !== BACKUP_FORMAT || snapshot.version !== BACKUP_VERSION) {
    throw new Error("Unsupported backup format or version");
  }
  if (typeof snapshot.snapshotId !== "string" || !/^[0-9a-f-]{36}$/i.test(snapshot.snapshotId)) {
    throw new Error("Invalid backup snapshot ID");
  }
  if (typeof snapshot.createdAt !== "string" || !Number.isFinite(Date.parse(snapshot.createdAt))) {
    throw new Error("Invalid backup timestamp");
  }
  if (typeof snapshot.databaseName !== "string" || snapshot.databaseName.length === 0) {
    throw new Error("Invalid source database name in backup");
  }
  if (!Array.isArray(snapshot.tables) || snapshot.tables.length === 0) {
    throw new Error("Backup snapshot contains no tables");
  }
  const names = new Set<string>();
  for (const table of snapshot.tables) {
    if (!table || typeof table !== "object") throw new Error("Invalid table in backup");
    assertIdentifier(table.name, "table name");
    if (names.has(table.name)) throw new Error("Duplicate table in backup");
    names.add(table.name);
    if (!Array.isArray(table.columns) || table.columns.length === 0) throw new Error(`Table ${table.name} has no columns`);
    const columnNames = new Set<string>();
    for (const column of table.columns) {
      assertIdentifier(column, "column name");
      if (columnNames.has(column)) throw new Error(`Duplicate column in table ${table.name}`);
      columnNames.add(column);
    }
    if (!Array.isArray(table.dependsOn) || !Array.isArray(table.rows)) throw new Error(`Invalid rows or dependencies for ${table.name}`);
    for (const dependency of table.dependsOn) assertIdentifier(dependency, "dependency table name");
    if (typeof table.createSql !== "string" || !table.createSql.startsWith(`CREATE TABLE ${quoteIdentifier(table.name)} `) || table.createSql.includes(";") || /--|\/\*|#/.test(table.createSql)) {
      throw new Error(`Unsafe CREATE TABLE statement for ${table.name}`);
    }
    for (const row of table.rows) {
      if (!row || typeof row !== "object" || Array.isArray(row)) throw new Error(`Invalid row in table ${table.name}`);
      const keys = Object.keys(row);
      if (keys.length !== table.columns.length || keys.some(key => !columnNames.has(key))) {
        throw new Error(`Backup row columns do not match ${table.name}`);
      }
    }
  }
  for (const table of snapshot.tables) {
    for (const dependency of table.dependsOn) {
      if (!names.has(dependency)) throw new Error(`Missing dependency ${dependency} for table ${table.name}`);
    }
  }
  if (typeof snapshot.schemaFingerprint !== "string" || !/^[a-f0-9]{64}$/.test(snapshot.schemaFingerprint)) {
    throw new Error("Invalid schema fingerprint");
  }
  const actual = calculateSchemaFingerprint(snapshot.tables);
  if (actual !== snapshot.schemaFingerprint) throw new Error("Backup schema fingerprint mismatch");
}

export async function captureDatabaseSnapshot(connection: Queryable, createdAt = new Date().toISOString()) {
  await connection.query("SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ");
  await connection.query("START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY");
  try {
    const [dbResult] = await connection.query("SELECT DATABASE() AS name");
    const dbName = rowsOf<{ name: string | null }>(dbResult)[0]?.name;
    if (!dbName) throw new Error("No database is selected in DATABASE_URL");

    const [tableResult] = await connection.query(
      "SELECT TABLE_NAME AS name, TABLE_TYPE AS objectType FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME",
      [dbName]
    );
    const objects = rowsOf<{ name: string; objectType: string }>(tableResult);
    const nonTables = objects.filter(object => object.objectType !== "BASE TABLE").map(object => `${object.objectType}:${object.name}`);
    if (nonTables.length > 0) throw new Error(`Backup does not support non-table objects: ${nonTables.join(", ")}`);
    const tableNames = objects.map(row => row.name);
    if (tableNames.length === 0) throw new Error("Selected database has no base tables to back up");

    const [triggerResult] = await connection.query(
      "SELECT TRIGGER_NAME AS name FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = ? ORDER BY TRIGGER_NAME",
      [dbName]
    );
    const triggerNames = rowsOf<{ name: string }>(triggerResult).map(row => row.name);
    const [routineResult] = await connection.query(
      "SELECT ROUTINE_NAME AS name FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA = ? ORDER BY ROUTINE_NAME",
      [dbName]
    );
    const routineNames = rowsOf<{ name: string }>(routineResult).map(row => row.name);
    const [eventResult] = await connection.query(
      "SELECT EVENT_NAME AS name FROM information_schema.EVENTS WHERE EVENT_SCHEMA = ? ORDER BY EVENT_NAME",
      [dbName]
    );
    const eventNames = rowsOf<{ name: string }>(eventResult).map(row => row.name);
    if (triggerNames.length || routineNames.length || eventNames.length) {
      const objects = [
        ...triggerNames.map(name => `trigger:${name}`),
        ...routineNames.map(name => `routine:${name}`),
        ...eventNames.map(name => `event:${name}`),
      ];
      throw new Error(`Backup does not support non-table objects: ${objects.join(", ")}`);
    }

    const [fkResult] = await connection.query(
      "SELECT TABLE_NAME AS tableName, REFERENCED_TABLE_NAME AS referencedTable FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = ? AND REFERENCED_TABLE_NAME IS NOT NULL ORDER BY TABLE_NAME, REFERENCED_TABLE_NAME",
      [dbName]
    );
    const dependencies = new Map<string, Set<string>>();
    for (const relation of rowsOf<{ tableName: string; referencedTable: string }>(fkResult)) {
      if (!dependencies.has(relation.tableName)) dependencies.set(relation.tableName, new Set());
      dependencies.get(relation.tableName)!.add(relation.referencedTable);
    }

    const tables: BackupTable[] = [];
    for (const name of tableNames) {
      const safeName = quoteIdentifier(name);
      const [createResult] = await connection.query(`SHOW CREATE TABLE ${safeName}`);
      const createRow = rowsOf<Record<string, unknown>>(createResult)[0];
      const createSql = createRow?.["Create Table"];
      if (typeof createSql !== "string") throw new Error(`Could not capture schema for table ${name}`);

      const [columnResult] = await connection.query(`SHOW COLUMNS FROM ${safeName}`);
      const columns = rowsOf<{ Field: string }>(columnResult).map(row => row.Field);
      const [dataResult] = await connection.query(`SELECT * FROM ${safeName}`);
      const rows = rowsOf<Record<string, unknown>>(dataResult).map(row => {
        const serialized: Record<string, SerializedValue> = {};
        for (const column of columns) serialized[column] = serializeValue(row[column]);
        return serialized;
      });
      tables.push({
        name,
        createSql,
        columns,
        dependsOn: [...(dependencies.get(name) ?? [])].sort(),
        rows,
      });
    }
    const snapshot = createDatabaseSnapshot({ databaseName: dbName, createdAt, tables });
    await connection.query("COMMIT");
    return snapshot;
  } catch (error) {
    await connection.query("ROLLBACK").catch(() => undefined);
    throw error;
  }
}

export function encryptSnapshot(snapshot: DatabaseSnapshot, passphrase: string) {
  validatePassphrase(passphrase);
  validateDatabaseSnapshot(snapshot);
  const plaintext = Buffer.from(JSON.stringify(snapshot), "utf8");
  if (plaintext.length > MAX_DECOMPRESSED_BACKUP_BYTES) throw new Error("Backup data exceeds the supported size limit");
  const compressed = gzipSync(plaintext, { level: 9 });
  if (compressed.length > MAX_ENCRYPTED_BACKUP_BYTES) throw new Error("Compressed backup exceeds the supported size limit");
  const salt = randomBytes(SALT_BYTES);
  const iv = randomBytes(IV_BYTES);
  const key = scryptSync(passphrase, salt, KEY_BYTES, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: 64 * 1024 * 1024,
  });
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(AAD);
  const ciphertext = Buffer.concat([cipher.update(compressed), cipher.final()]);
  const envelope: BackupEnvelope = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    algorithm: "aes-256-gcm",
    kdf: "scrypt",
    scrypt: { n: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P },
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    ciphertext: ciphertext.toString("base64"),
  };
  const bytes = Buffer.from(JSON.stringify(envelope), "utf8");
  if (bytes.length > MAX_ENCRYPTED_BACKUP_BYTES) throw new Error("Encrypted backup exceeds the supported size limit");
  return bytes;
}

function decodeBase64(value: string, expectedLength?: number) {
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new Error("Invalid encrypted backup encoding");
  }
  const decoded = Buffer.from(value, "base64");
  if (expectedLength !== undefined && decoded.length !== expectedLength) throw new Error("Invalid encrypted backup parameter length");
  return decoded;
}

export function decryptSnapshot(bytes: Buffer, passphrase: string): DatabaseSnapshot {
  validatePassphrase(passphrase);
  if (bytes.length === 0 || bytes.length > MAX_ENCRYPTED_BACKUP_BYTES) throw new Error("Encrypted backup is empty or too large");
  let envelope: BackupEnvelope;
  try {
    envelope = JSON.parse(bytes.toString("utf8")) as BackupEnvelope;
  } catch {
    throw new Error("Backup envelope is not valid JSON");
  }
  if (
    !envelope ||
    envelope.format !== BACKUP_FORMAT ||
    envelope.version !== BACKUP_VERSION ||
    envelope.algorithm !== "aes-256-gcm" ||
    envelope.kdf !== "scrypt" ||
    envelope.scrypt?.n !== SCRYPT_N ||
    envelope.scrypt?.r !== SCRYPT_R ||
    envelope.scrypt?.p !== SCRYPT_P ||
    typeof envelope.ciphertext !== "string"
  ) {
    throw new Error("Unsupported encrypted backup envelope");
  }
  const salt = decodeBase64(envelope.salt, SALT_BYTES);
  const iv = decodeBase64(envelope.iv, IV_BYTES);
  const tag = decodeBase64(envelope.tag, TAG_BYTES);
  const ciphertext = decodeBase64(envelope.ciphertext);
  const key = scryptSync(passphrase, salt, KEY_BYTES, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: 64 * 1024 * 1024,
  });
  let plaintext: Buffer;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAAD(AAD);
    decipher.setAuthTag(tag);
    const compressed = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    plaintext = gunzipSync(compressed, { maxOutputLength: MAX_DECOMPRESSED_BACKUP_BYTES });
  } catch {
    throw new Error("Backup authentication, decryption, or decompression failed");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(plaintext.toString("utf8"));
  } catch {
    throw new Error("Decrypted backup payload is not valid JSON");
  }
  validateDatabaseSnapshot(parsed);
  const snapshot = parsed as DatabaseSnapshot;
  for (const table of snapshot.tables) {
    table.rows = table.rows.map(row => {
      const revived: Record<string, SerializedValue> = {};
      for (const [column, value] of Object.entries(row)) {
        revived[column] = serializeValue(reviveValue(value));
      }
      return revived;
    });
  }
  return snapshot;
}

function topologicalTables(tables: BackupTable[]) {
  const remaining = new Map(tables.map(table => [table.name, table]));
  const result: BackupTable[] = [];
  const emitted = new Set<string>();
  while (remaining.size > 0) {
    const next = [...remaining.values()]
      .filter(table => table.dependsOn.every(name => name === table.name || emitted.has(name)))
      .sort((a, b) => a.name.localeCompare(b.name))[0];
    if (!next) throw new Error("Backup table dependencies contain a cycle");
    result.push(next);
    emitted.add(next.name);
    remaining.delete(next.name);
  }
  return result;
}

export async function restoreSnapshot(
  connection: Queryable,
  snapshot: DatabaseSnapshot,
  options: { replaceExisting?: boolean; confirmation?: string } = {}
) {
  validateDatabaseSnapshot(snapshot);
  const [dbResult] = await connection.query("SELECT DATABASE() AS name");
  const dbName = rowsOf<{ name: string | null }>(dbResult)[0]?.name;
  if (!dbName) throw new Error("No destination database is selected");
  const [tableResult] = await connection.query(
    "SELECT TABLE_NAME AS name, TABLE_TYPE AS objectType FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME",
    [dbName]
  );
  const existingObjects = rowsOf<{ name: string; objectType: string }>(tableResult);
  const unsupportedObjects = existingObjects.filter(object => object.objectType !== "BASE TABLE");
  if (unsupportedObjects.length > 0) {
    throw new Error(`Destination contains unsupported non-table objects (${unsupportedObjects.map(object => object.name).join(", ")}); refusing restore`);
  }
  const existingTables = existingObjects.map(row => row.name);
  const expectedConfirmation = `RESTORE ${snapshot.snapshotId} INTO ${dbName}`;
  if (options.confirmation !== expectedConfirmation) {
    throw new Error(`Restore requires the exact target confirmation: ${expectedConfirmation}`);
  }
  if (existingTables.length > 0) {
    if (!options.replaceExisting) {
      throw new Error(`Destination database ${dbName} is not empty. Refusing to replace tables. To proceed after separate authorization, use --replace-existing and the exact confirmation: ${expectedConfirmation}`);
    }
  }

  await connection.query("SET FOREIGN_KEY_CHECKS = 0");
  try {
    if (existingTables.length > 0) {
      for (const tableName of existingTables) await connection.query(`DROP TABLE ${quoteIdentifier(tableName)}`);
    }
    for (const table of topologicalTables(snapshot.tables)) await connection.query(table.createSql);
    for (const table of topologicalTables(snapshot.tables)) {
      if (table.rows.length === 0) continue;
      const columnsSql = table.columns.map(quoteIdentifier).join(", ");
      const placeholders = `(${table.columns.map(() => "?").join(", ")})`;
      for (let offset = 0; offset < table.rows.length; offset += 100) {
        const batch = table.rows.slice(offset, offset + 100);
        const values = batch.flatMap(row => table.columns.map(column => reviveValue(row[column])));
        const batchSql = `INSERT INTO ${quoteIdentifier(table.name)} (${columnsSql}) VALUES ${batch.map(() => placeholders).join(", ")}`;
        await connection.query(batchSql, values);
      }
    }
  } finally {
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");
  }

  const [verificationResult] = await connection.query(
    "SELECT TABLE_NAME AS name FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_TYPE = 'BASE TABLE' ORDER BY TABLE_NAME",
    [dbName]
  );
  const restoredNames = rowsOf<{ name: string }>(verificationResult).map(row => row.name).sort();
  const expectedNames = snapshot.tables.map(table => table.name).sort();
  if (JSON.stringify(restoredNames) !== JSON.stringify(expectedNames)) throw new Error("Restored table list does not match the backup");
  for (const table of snapshot.tables) {
    const [countResult] = await connection.query(`SELECT COUNT(*) AS count FROM ${quoteIdentifier(table.name)}`);
    const count = Number(rowsOf<{ count: number | string }>(countResult)[0]?.count);
    if (count !== table.rows.length) throw new Error(`Restored row count verification failed for ${table.name}`);
  }
  return { databaseName: dbName, snapshotId: snapshot.snapshotId, tables: snapshot.tables.length, rows: snapshot.tables.reduce((sum, table) => sum + table.rows.length, 0) };
}

export function createBackupObjectKey(createdAt = new Date(), id: string = randomUUID()) {
  const stamp = createdAt.toISOString().replace(/[-:.]/g, "").replace("T", "-").replace("Z", "Z");
  return `edukont/backups/${stamp}-${id}.edk`;
}

export function validateStorageKey(key: string) {
  if (
    !/^[A-Za-z0-9._/-]{1,512}$/.test(key) ||
    !key.startsWith("edukont/backups/") ||
    key.split("/").some(segment => segment === "" || segment === "." || segment === "..")
  ) {
    throw new Error("Use a backup object key beginning with edukont/backups/");
  }
  return key;
}
