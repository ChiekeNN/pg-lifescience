import { randomUUID } from "node:crypto";
import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { placements, siteStats, testimonials, users } from "@/db/schema";
import { placementSeeds } from "@/content/successStories";
import { statDefinitions } from "@/content/stats";
import { testimonialSeeds } from "@/content/testimonials";
import { hashPassword } from "@/lib/password";

export const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@pglifesciences.com";
export const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "PGLS-Admin-2024";

/**
 * Idempotent seeding of the admin account, testimonials, placements and the
 * editable stat values. Safe to call on every admin page render.
 */
export async function ensureSeedData() {
  try {
    await seedAdminUser();
    await seedTestimonials();
    await seedPlacements();
    await seedStats();
  } catch (error) {
    console.error("[seed] unable to seed database:", error);
  }
}

async function seedAdminUser() {
  const [existing] = await db.select({ count: count() }).from(users);
  if ((existing?.count ?? 0) > 0) return;

  await db.insert(users).values({
    id: randomUUID(),
    name: "PG Life Sciences Admin",
    email: DEFAULT_ADMIN_EMAIL.toLowerCase(),
    emailVerified: new Date(),
    passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
    role: "admin",
  });

  console.info(
    `[seed] admin user created — email: ${DEFAULT_ADMIN_EMAIL} password: ${DEFAULT_ADMIN_PASSWORD}`,
  );
}

async function seedTestimonials() {
  const [existing] = await db.select({ count: count() }).from(testimonials);
  if ((existing?.count ?? 0) > 0) return;

  await db.insert(testimonials).values(
    testimonialSeeds.map((seed) => ({
      name: seed.name,
      title: seed.title,
      company: seed.company,
      quote: seed.quote,
      sortOrder: seed.sortOrder,
      published: seed.published,
    })),
  );
}

async function seedPlacements() {
  const [existing] = await db.select({ count: count() }).from(placements);
  if ((existing?.count ?? 0) > 0) return;

  await db.insert(placements).values(
    placementSeeds.map((seed, index) => ({
      roleTitle: seed.roleTitle,
      sector: seed.sector,
      region: seed.region,
      placedAt: seed.placedAt,
      summary: seed.summary,
      isLeadership: seed.isLeadership,
      published: seed.published,
      sortOrder: index,
    })),
  );
}

async function seedStats() {
  for (const stat of statDefinitions) {
    const [existing] = await db.select().from(siteStats).where(eq(siteStats.key, stat.key)).limit(1);
    if (existing) continue;
    await db.insert(siteStats).values({
      key: stat.key,
      label: stat.label,
      value: stat.value,
      suffix: stat.suffix,
      prefix: stat.prefix,
      description: stat.description,
    });
  }
}
