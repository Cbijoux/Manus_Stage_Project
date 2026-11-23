import { describe, expect, it } from "vitest";
import {
  assertRestoreTargetAllowed,
  createDatabaseSnapshot,
  createBackupObjectKey,
  decryptSnapshot,
  encryptSnapshot,
  restoreSnapshot,
  validateDatabaseSnapshot,
  validateStorageKey,
  type DatabaseSnapshot,
} from "./db-backup-core";

const KEY = "unit-test-only-not-a-school-secret-0123456789";
const DATABASE = "edukont_fixture_only";
const ID = "123e4567-e89b-12d3-a456-426614174000";

function fixtureSnapshot(): DatabaseSnapshot {
  return createDatabaseSnapshot({
    snapshotId: ID,
    createdAt: "2026-01-02T03:04:05.000Z",
    databaseName: DATABASE,
    tables: [
      {
        name: "students_fixture",
        createSql: "CREATE TABLE `students_fixture` (`id` int NOT NULL, `name` varchar(80) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
        columns: ["id", "name"],
        dependsOn: [],
        rows: [
          { id: 1, name: "Fixture Ada" },
          { id: 2, name: "Fixture René" },
        ],
      },
      {
        name: "attendance_fixture",
        createSql: "CREATE TABLE `attendance_fixture` (`id` int NOT NULL, `student_id` int NOT NULL, `marked_at` datetime NOT NULL, PRIMARY KEY (`id`), CONSTRAINT `fk_fixture` FOREIGN KEY (`student_id`) REFERENCES `students_fixture` (`id`)) ENGINE=InnoDB",
        columns: ["id", "student_id", "marked_at"],
        dependsOn: ["students_fixture"],
        rows: [{ id: 9, student_id: 1, marked_at: { __edukontBackupType: "date", iso: "2026-01-02T03:04:05.000Z" } }],
      },
    ],
  });
}

function selfReferencingSnapshot(): DatabaseSnapshot {
  return createDatabaseSnapshot({
    snapshotId: ID,
    createdAt: "2026-01-02T03:04:05.000Z",
    databaseName: DATABASE,
    tables: [{
      name: "categories_fixture",
      createSql: "CREATE TABLE `categories_fixture` (`id` int NOT NULL, `parent_id` int DEFAULT NULL, PRIMARY KEY (`id`), CONSTRAINT `fk_category_parent` FOREIGN KEY (`parent_id`) REFERENCES `categories_fixture` (`id`)) ENGINE=InnoDB",
      columns: ["id", "parent_id"],
      dependsOn: ["categories_fixture"],
      rows: [{ id: 1, parent_id: null }, { id: 2, parent_id: 1 }],
    }],
  });
}

class RestoreDatabaseFixture {
  tables = new Map<string, number>();
  statements: string[] = [];
  constructor(private readonly databaseName = DATABASE, existing: string[] = []) {
    for (const name of existing) this.tables.set(name, 0);
  }
  async query(sql: string, values: unknown[] = []): Promise<[unknown, unknown]> {
    this.statements.push(sql);
    if (sql === "SELECT DATABASE() AS name") return [[{ name: this.databaseName }], []];
    if (
      sql.startsWith("SELECT TABLE_NAME AS name, TABLE_TYPE AS objectType FROM information_schema.TABLES") ||
      sql.startsWith("SELECT TABLE_NAME AS name FROM information_schema.TABLES")
    ) {
      return [[...this.tables.keys()].sort().map(name => ({ name, objectType: "BASE TABLE" })) , []];
    }
    if (sql.startsWith("SET FOREIGN_KEY_CHECKS")) return [[], []];
    if (sql.startsWith("CREATE TABLE ")) {
      const name = sql.match(/^CREATE TABLE `([^`]+)`/)?.[1];
      if (!name) throw new Error("Fixture could not parse CREATE TABLE");
      this.tables.set(name, 0);
      return [[], []];
    }
    if (sql.startsWith("DROP TABLE ")) {
      const name = sql.match(/^DROP TABLE `([^`]+)`/)?.[1];
      if (name) this.tables.delete(name);
      return [[], []];
    }
    if (sql.startsWith("INSERT INTO ")) {
      const name = sql.match(/^INSERT INTO `([^`]+)`/)?.[1];
      const columns = sql.match(/\(([^)]+)\) VALUES/)?.[1].split(",").length ?? 0;
      if (!name || !columns) throw new Error("Fixture could not parse INSERT");
      this.tables.set(name, (this.tables.get(name) ?? 0) + values.length / columns);
      return [[], []];
    }
    const count = sql.match(/^SELECT COUNT\(\*\) AS count FROM `([^`]+)`$/);
    if (count) return [[{ count: this.tables.get(count[1]) ?? 0 }], []];
    throw new Error(`Unexpected fixture query: ${sql}`);
  }
}

describe("EduKont backup encryption", () => {
  it("accepts generated .edk storage keys and rejects traversal", () => {
    const key = createBackupObjectKey(new Date("2026-01-02T03:04:05.000Z"), ID);
    expect(validateStorageKey(key)).toBe(key);
    expect(() => validateStorageKey("edukont/backups/../other.edk")).toThrow(/backup object key/i);
    expect(() => validateStorageKey("other/backups/fixture.edk")).toThrow(/backup object key/i);
  });

  it("round-trips a synthetic snapshot with schema, dependencies, dates and rows", () => {
    const original = fixtureSnapshot();
    const encrypted = encryptSnapshot(original, KEY);
    expect(encrypted.toString("utf8")).not.toContain("Fixture Ada");
    const restored = decryptSnapshot(encrypted, KEY);
    expect(restored).toEqual(original);
  });

  it("rejects a wrong key and ciphertext tampering", () => {
    const encrypted = encryptSnapshot(fixtureSnapshot(), KEY);
    expect(() => decryptSnapshot(encrypted, `${KEY}-wrong`)).toThrow(/authentication|decryption/i);
    const envelope = JSON.parse(encrypted.toString("utf8")) as { ciphertext: string };
    const chars = envelope.ciphertext.split("");
    chars[0] = chars[0] === "A" ? "B" : "A";
    envelope.ciphertext = chars.join("");
    expect(() => decryptSnapshot(Buffer.from(JSON.stringify(envelope)), KEY)).toThrow(/authentication|decryption/i);
  });

  it("rejects schema fingerprint mismatch before restore", () => {
    const altered = fixtureSnapshot();
    altered.schemaFingerprint = "0".repeat(64);
    expect(() => validateDatabaseSnapshot(altered)).toThrow(/schema fingerprint mismatch/i);
  });
});

describe("restore safety with synthetic database fixtures", () => {
  it("allows local targets by default and requires explicit authorization for remote targets", () => {
    for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
      expect(() => assertRestoreTargetAllowed(`mysql://user:password@${host}:3306/${DATABASE}`)).not.toThrow();
    }
    const remoteUrl = `mysql://user:private-value@db.example:3306/${DATABASE}`;
    expect(() => assertRestoreTargetAllowed(remoteUrl)).toThrow(/non-local database is blocked/i);
    expect(() => assertRestoreTargetAllowed(remoteUrl)).toThrow(/--authorize-remote-target/);
    expect(() => assertRestoreTargetAllowed(remoteUrl, true)).not.toThrow();
  });

  it("refuses a populated database before issuing destructive SQL", async () => {
    const target = new RestoreDatabaseFixture(DATABASE, ["existing_school_table"]);
    await expect(restoreSnapshot(target, fixtureSnapshot(), {
      confirmation: `RESTORE ${ID} INTO ${DATABASE}`,
    })).rejects.toThrow(/not empty/i);
    expect(target.statements.some(sql => sql.startsWith("DROP TABLE") || sql.startsWith("CREATE TABLE"))).toBe(false);
  });

  it("requires an exact snapshot-and-database confirmation even for an empty target", async () => {
    const target = new RestoreDatabaseFixture();
    await expect(restoreSnapshot(target, fixtureSnapshot())).rejects.toThrow(/exact target confirmation/i);
    expect(target.statements.some(sql => sql.startsWith("CREATE TABLE"))).toBe(false);
  });

  it("restores all fixture tables in dependency order and verifies row counts", async () => {
    const target = new RestoreDatabaseFixture();
    const result = await restoreSnapshot(target, fixtureSnapshot(), {
      confirmation: `RESTORE ${ID} INTO ${DATABASE}`,
    });
    expect(result).toEqual({ databaseName: DATABASE, snapshotId: ID, tables: 2, rows: 3 });
    const creates = target.statements.filter(sql => sql.startsWith("CREATE TABLE"));
    expect(creates[0]).toContain("students_fixture");
    expect(creates[1]).toContain("attendance_fixture");
    expect(target.tables.get("students_fixture")).toBe(2);
    expect(target.tables.get("attendance_fixture")).toBe(1);
  });

  it("restores a table with a self-referencing foreign key", async () => {
    const snapshot = selfReferencingSnapshot();
    const target = new RestoreDatabaseFixture();
    const result = await restoreSnapshot(target, snapshot, {
      confirmation: `RESTORE ${ID} INTO ${DATABASE}`,
    });
    expect(result).toEqual({ databaseName: DATABASE, snapshotId: ID, tables: 1, rows: 2 });
    expect(target.tables.get("categories_fixture")).toBe(2);
  });

  it("requires both replacement mode and the exact confirmation for populated targets", async () => {
    const target = new RestoreDatabaseFixture(DATABASE, ["existing_school_table"]);
    await expect(restoreSnapshot(target, fixtureSnapshot(), {
      replaceExisting: true,
      confirmation: "RESTORE something-else INTO wrong-database",
    })).rejects.toThrow(/exact target confirmation/i);
    expect(target.tables.has("existing_school_table")).toBe(true);
  });
});
