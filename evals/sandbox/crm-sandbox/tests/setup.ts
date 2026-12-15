import { createClient } from "@libsql/client";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll } from "vitest";

// Mỗi file test dùng một database SQLite tạm, áp dụng các migration trong prisma/migrations.
const dir = mkdtempSync(join(tmpdir(), "crm-test-"));
const url = `file:${join(dir, "test.db")}`;
process.env.DATABASE_URL = url;

const migrationsDir = join(process.cwd(), "prisma", "migrations");
const client = createClient({ url });
for (const name of readdirSync(migrationsDir).sort()) {
  const sqlFile = join(migrationsDir, name, "migration.sql");
  if (existsSync(sqlFile)) {
    await client.executeMultiple(readFileSync(sqlFile, "utf8"));
  }
}
client.close();

const { db } = await import("@/server/db");

afterAll(async () => {
  await db.$disconnect();
  rmSync(dir, { recursive: true, force: true });
});
