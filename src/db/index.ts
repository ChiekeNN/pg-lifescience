import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

type CachedDatabase = {
  url: string;
  pool: Pool;
  db: ReturnType<typeof drizzle>;
};

const globalForDb = globalThis as typeof globalThis & {
  __pgLifeSciencesDatabase?: CachedDatabase;
};
let cachedDatabase = globalForDb.__pgLifeSciencesDatabase;

/** The public website can run without a database; database features cannot. */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/** Create a database connection only when a database-backed feature is used. */
export function getDb(): ReturnType<typeof drizzle> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for database-backed features");
  }

  if (!cachedDatabase || cachedDatabase.url !== databaseUrl) {
    const pool = new Pool({ connectionString: databaseUrl });
    cachedDatabase = { url: databaseUrl, pool, db: drizzle(pool) };
    if (process.env.NODE_ENV !== "production") {
      globalForDb.__pgLifeSciencesDatabase = cachedDatabase;
    }
  }

  return cachedDatabase.db;
}
