import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to configure Drizzle Kit.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  // Limit introspection to expected names; still use a dedicated database.
  tablesFilter: [
    "enquiries",
    "placements",
    "testimonials",
    "site_stats",
    "users",
    "accounts",
    "sessions",
    "verification_tokens",
  ],
  dbCredentials: { url: databaseUrl },
});
