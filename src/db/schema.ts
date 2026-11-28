import {
  boolean,
  customType,
  date,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/**
 * Postgres `bytea` column. Used to store candidate CVs (max 4 MB) so the
 * admin team can download them later without relying on ephemeral disk.
 */
export const bytea = customType<{ data: Buffer; notNull: false }>({
  dataType() {
    return "bytea";
  },
});

/**
 * Access is server-side only. RLS without public policies protects the tables
 * from direct access through services such as the Supabase Data API. The
 * DATABASE_URL role must own the tables or otherwise bypass RLS.
 */
export const enquiries = pgTable(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    company: text("company"),
    /** "employer" | "candidate" */
    role: text("role"),
    message: text("message").notNull(),
    consent: boolean("consent").notNull().default(false),
    cvName: text("cv_name"),
    cvType: text("cv_type"),
    cvSize: integer("cv_size"),
    cvData: bytea("cv_data"),
    /** "new" | "read" | "archived" */
    status: text("status").notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    createdAtIdx: index("enquiries_created_at_idx").on(table.createdAt),
  }),
).enableRLS();

export const placements = pgTable(
  "placements",
  {
    id: serial("id").primaryKey(),
    roleTitle: text("role_title").notNull(),
    sector: text("sector").notNull(),
    region: text("region").notNull(),
    placedAt: date("placed_at").notNull(),
    summary: text("summary"),
    isLeadership: boolean("is_leadership").notNull().default(false),
    published: boolean("published").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    publishedIdx: index("placements_published_idx").on(table.published),
  }),
).enableRLS();

export const testimonials = pgTable(
  "testimonials",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    title: text("title").notNull(),
    company: text("company").notNull(),
    quote: text("quote").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    published: boolean("published").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    publishedIdx: index("testimonials_published_idx").on(table.published),
  }),
).enableRLS();

export const siteStats = pgTable(
  "site_stats",
  {
    id: serial("id").primaryKey(),
    key: text("key").notNull().unique(),
    label: text("label").notNull(),
    value: integer("value").notNull(),
    suffix: text("suffix").notNull().default(""),
    prefix: text("prefix").notNull().default(""),
    description: text("description"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    keyIdx: uniqueIndex("site_stats_key_idx").on(table.key),
  }),
).enableRLS();

/* ------------------------------------------------------------------ */
/* Auth.js / NextAuth tables                                           */
/* ------------------------------------------------------------------ */

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified", { withTimezone: true }),
  image: text("image"),
  passwordHash: text("password_hash"),
  role: text("role").notNull().default("admin"),
}).enableRLS();

export const accounts = pgTable(
  "accounts",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => ({
    compoundKey: uniqueIndex("accounts_provider_compound_idx").on(
      table.provider,
      table.providerAccountId,
    ),
  }),
).enableRLS();

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { withTimezone: true }).notNull(),
}).enableRLS();

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { withTimezone: true }).notNull(),
  },
  (table) => ({
    compoundKey: uniqueIndex("verification_tokens_compound_idx").on(
      table.identifier,
      table.token,
    ),
  }),
).enableRLS();

export type Enquiry = typeof enquiries.$inferSelect;
export type Placement = typeof placements.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type SiteStat = typeof siteStats.$inferSelect;
export type User = typeof users.$inferSelect;
