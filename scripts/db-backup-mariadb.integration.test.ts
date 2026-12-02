import { afterAll, describe, expect, it } from "vitest";
import { createConnection } from "mysql2/promise";
import {
  captureDatabaseSnapshot,
  decryptSnapshot,
  encryptSnapshot,
  restoreSnapshot,
} from "./db-backup-core";

const sourceUrl = process.env.EDUKONT_TEST_MYSQL_SOURCE_URL;
const targetUrl = process.env.EDUKONT_TEST_MYSQL_TARGET_URL;
const passphrase = "integration-fixture-only-not-a-real-backup-key-0123456789";
const tableNames = ["backup_fixture_students", "backup_fixture_attendance", "backup_fixture_categories"];

type LocalTarget = { url: string; database: string };
function assertLocalTestUrl(raw: string, variable: string): LocalTarget {
  const url = new URL(raw);
  const database = decodeURIComponent(url.pathname.slice(1));
  if (!["localhost", "127.0.0.1", "::1"].includes(url.hostname)) {
    throw new Error(`${variable} must use localhost; this test must never use a remote/shared database`);
  }
  if (!/^edukont_backup_(source|restore)_test$/.test(database)) {
    throw new Error(`${variable} must use a dedicated edukont_backup_*_test database`);
  }
  url.searchParams.set("dateStrings", "true");
  url.searchParams.set("supportBigNumbers", "true");
  url.searchParams.set("bigNumberStrings", "true");
  return { url: url.toString(), database };
}

const enabled = Boolean(sourceUrl && targetUrl);
const integration = describe.skipIf(!enabled);

integration("isolated MariaDB backup and restore integration", () => {
  let source: Awaited<ReturnType<typeof createConnection>>;
  let target: Awaited<ReturnType<typeof createConnection>>;
  let targetDatabase = "";

  afterAll(async () => {
    if (source) {
      for (const table of [...tableNames].reverse()) await source.query(`DROP TABLE IF EXISTS \`${table}\``);
      await source.end();
    }
    if (target) {
      for (const table of [...tableNames].reverse()) await target.query(`DROP TABLE IF EXISTS \`${table}\``);
      await target.end();
    }
  });

  it("captures, encrypts and restores synthetic MySQL data only", async () => {
    const sourceTarget = assertLocalTestUrl(sourceUrl!, "EDUKONT_TEST_MYSQL_SOURCE_URL");
    const restoreTarget = assertLocalTestUrl(targetUrl!, "EDUKONT_TEST_MYSQL_TARGET_URL");
    if (sourceTarget.database === restoreTarget.database) throw new Error("Source and restore databases must be distinct");
    targetDatabase = restoreTarget.database;
    source = await createConnection(sourceTarget.url);
    target = await createConnection(restoreTarget.url);

    const [targetTables] = await target.query(
      "SELECT TABLE_NAME AS name FROM information_schema.TABLES WHERE TABLE_SCHEMA = ?",
      [targetDatabase],
    );
    if ((targetTables as Array<{ name: string }>).length > 0) {
      throw new Error("Restore target must be empty before this isolated integration test");
    }

    await source.query("DROP TABLE IF EXISTS `backup_fixture_categories`");
    await source.query("DROP TABLE IF EXISTS `backup_fixture_attendance`");
    await source.query("DROP TABLE IF EXISTS `backup_fixture_students`");
    await source.query(`CREATE TABLE \`backup_fixture_students\` (
      \`id\` int NOT NULL,
      \`name\` varchar(80) NOT NULL,
      \`balance\` decimal(9,2) NOT NULL,
      \`payload\` varbinary(16) NOT NULL,
      \`marked_at\` datetime NOT NULL,
      PRIMARY KEY (\`id\`)
    ) ENGINE=InnoDB`);
    await source.query(`CREATE TABLE \`backup_fixture_attendance\` (
      \`id\` int NOT NULL,
      \`student_id\` int NOT NULL,
      PRIMARY KEY (\`id\`),
      CONSTRAINT \`fk_backup_fixture\` FOREIGN KEY (\`student_id\`) REFERENCES \`backup_fixture_students\` (\`id\`)
    ) ENGINE=InnoDB`);
    await source.query(`CREATE TABLE \`backup_fixture_categories\` (
      \`id\` int NOT NULL,
      \`parent_id\` int DEFAULT NULL,
      \`name\` varchar(80) NOT NULL,
      PRIMARY KEY (\`id\`),
      CONSTRAINT \`fk_backup_fixture_category_parent\` FOREIGN KEY (\`parent_id\`) REFERENCES \`backup_fixture_categories\` (\`id\`)
    ) ENGINE=InnoDB`);
    await source.query(
      "INSERT INTO `backup_fixture_students` (`id`, `name`, `balance`, `payload`, `marked_at`) VALUES (?, ?, ?, ?, ?), (?, ?, ?, ?, ?)",
      [1, "Fixture Ada", "125.50", Buffer.from([0, 1, 2, 255]), "2026-01-02 03:04:05", 2, "Fixture René", "0.00", Buffer.from([10, 20]), "2026-02-03 04:05:06"],
    );
    await source.query("INSERT INTO `backup_fixture_attendance` (`id`, `student_id`) VALUES (10, 1), (11, 2)");
    await source.query("INSERT INTO `backup_fixture_categories` (`id`, `parent_id`, `name`) VALUES (1, NULL, 'Fixture root'), (2, 1, 'Fixture child')");

    const snapshot = await captureDatabaseSnapshot(source);
    expect(snapshot.databaseName).toBe(sourceTarget.database);
    expect(snapshot.tables.map(table => table.name).sort()).toEqual([...tableNames].sort());
    expect(snapshot.tables.find(table => table.name === "backup_fixture_categories")?.dependsOn).toEqual(["backup_fixture_categories"]);
    const encrypted = encryptSnapshot(snapshot, passphrase);
    const verified = decryptSnapshot(encrypted, passphrase);
    const result = await restoreSnapshot(target, verified, {
      confirmation: `RESTORE ${verified.snapshotId} INTO ${restoreTarget.database}`,
    });
    expect(result).toEqual({ databaseName: restoreTarget.database, snapshotId: verified.snapshotId, tables: 3, rows: 6 });
    const [rows] = await target.query("SELECT `id`, `name`, `balance`, `payload`, `marked_at` FROM `backup_fixture_students` ORDER BY `id`");
    const restoredRows = rows as Array<{ id: number; name: string; balance: string; payload: Buffer; marked_at: string }>;
    expect(restoredRows.map(row => [row.id, row.name, row.balance, row.payload.toString("hex"), row.marked_at])).toEqual([
      [1, "Fixture Ada", "125.50", "000102ff", "2026-01-02 03:04:05"],
      [2, "Fixture René", "0.00", "0a14", "2026-02-03 04:05:06"],
    ]);
    const [categoryRows] = await target.query("SELECT `id`, `parent_id`, `name` FROM `backup_fixture_categories` ORDER BY `id`");
    expect(categoryRows).toEqual([
      { id: 1, parent_id: null, name: "Fixture root" },
      { id: 2, parent_id: 1, name: "Fixture child" },
    ]);
  });
});
