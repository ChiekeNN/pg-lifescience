import assert from "node:assert/strict";
import { test } from "node:test";
import { PgTable, getTableConfig } from "drizzle-orm/pg-core";
import * as schema from "../src/db/schema";

test("Drizzle Kit uses DATABASE_URL instead of a hard-coded database", async () => {
  const original = process.env.DATABASE_URL;
  const databaseUrl = "postgresql://test:test@localhost:5432/test_database";
  process.env.DATABASE_URL = databaseUrl;
  try {
    const { default: config } = await import("../drizzle.config");
    assert.ok("dbCredentials" in config);
    const credentials = config.dbCredentials;
    assert.ok(credentials);
    assert.ok("url" in credentials);
    assert.equal(credentials.url, databaseUrl);
    const tableNames = (Object.values(schema) as unknown[])
      .filter((value): value is PgTable => value instanceof PgTable)
      .map((table) => getTableConfig(table).name)
      .sort();
    assert.deepEqual([...(config.tablesFilter as string[])].sort(), tableNames);
  } finally {
    if (original === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = original;
  }
});
