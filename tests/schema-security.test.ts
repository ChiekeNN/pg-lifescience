import assert from "node:assert/strict";
import { test } from "node:test";
import { PgTable, getTableConfig } from "drizzle-orm/pg-core";
import * as schema from "../src/db/schema";

test("all application tables deny direct access without an RLS policy", () => {
  const tables = (Object.values(schema) as unknown[]).filter((value): value is PgTable => value instanceof PgTable);
  assert.equal(tables.length, 8);
  for (const table of tables) {
    const config = getTableConfig(table);
    assert.equal(config.enableRLS, true, `${config.name} must enable RLS`);
    assert.equal(config.policies.length, 0, `${config.name} must not expose direct-access policies`);
  }
});
