import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { placements, testimonials, type Placement, type Testimonial } from "@/db/schema";
import { placementSeeds } from "@/content/successStories";
import { testimonialSeeds } from "@/content/testimonials";

export type TestimonialView = Pick<Testimonial, "id" | "name" | "title" | "company" | "quote"> & {
  sortOrder: number;
};

export async function getPublishedTestimonials(): Promise<TestimonialView[]> {
  try {
    const rows = await getDb()
      .select()
      .from(testimonials)
      .where(eq(testimonials.published, true))
      .orderBy(testimonials.sortOrder);
    if (rows.length > 0) {
      return rows.map((row) => ({
        id: row.id,
        name: row.name,
        title: row.title,
        company: row.company,
        quote: row.quote,
        sortOrder: row.sortOrder,
      }));
    }
  } catch {
    /* fall through to the seeded content */
  }

  return testimonialSeeds.map((seed, index) => ({
    id: index + 1,
    name: seed.name,
    title: seed.title,
    company: seed.company,
    quote: seed.quote,
    sortOrder: seed.sortOrder,
  }));
}

export async function getPublishedPlacements(): Promise<Placement[]> {
  try {
    const rows = await getDb()
      .select()
      .from(placements)
      .where(eq(placements.published, true))
      .orderBy(desc(placements.placedAt));
    if (rows.length > 0) return rows;
  } catch {
    /* fall through to the seeded content */
  }

  return placementSeeds.map((seed, index) => ({
    id: index + 1,
    roleTitle: seed.roleTitle,
    sector: seed.sector,
    region: seed.region,
    placedAt: seed.placedAt,
    summary: seed.summary,
    isLeadership: seed.isLeadership,
    published: seed.published,
    sortOrder: index,
    createdAt: new Date(`${seed.placedAt}T00:00:00.000Z`),
  }));
}
