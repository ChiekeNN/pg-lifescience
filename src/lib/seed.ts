import { randomUUID } from "node:crypto";
import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { placements, siteStats, testimonials, users } from "@/db/schema";
import { placementSeeds } from "@/content/successStories";
import { statDefinitions } from "@/content/stats";
import { testimonialSeeds } from "@/content/testimonials";
import { hashPassword } from "@/lib/password";
import { getInitialAdminCredentials } from "@/lib/security-config";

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

  const credentials = getInitialAdminCredentials(process.env);
  if (!credentials) {
    console.warn(
      "[seed] Initial admin not created: configure a valid ADMIN_EMAIL and a unique ADMIN_PASSWORD of at least 12 characters.",
    );
    return;
  }

  const inserted = await db
    .insert(users)
    .values({
      id: randomUUID(),
      name: "PG Life Sciences Admin",
      email: credentials.email,
      emailVerified: new Date(),
      passwordHash: hashPassword(credentials.password),
      role: "admin",
    })
    .onConflictDoNothing({ target: users.email })
    .returning({ id: users.id });

  if (inserted.length > 0) console.info("[seed] initial admin user created");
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
