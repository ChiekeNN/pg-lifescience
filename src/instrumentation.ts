/**
 * Runs once when the Next.js server boots. Seeds the staff account,
 * testimonials, placements and editable stat values so a fresh deployment
 * is immediately usable.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { ensureSeedData } = await import("@/lib/seed");
  await ensureSeedData();
}
