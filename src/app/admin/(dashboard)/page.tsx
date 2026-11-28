import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries, placements, testimonials } from "@/db/schema";
import { getAllStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

const statCards = [
  { key: "search-success-rate", label: "Search success rate", suffix: "%" },
  { key: "weeks-to-fill", label: "Weeks to fill", suffix: " wks" },
  { key: "placements", label: "Life science placements", suffix: "+" },
  { key: "countries", label: "Countries", suffix: "+" },
] as const;

export default async function AdminOverviewPage() {
  await requireAdmin();
  const [enquiryRows, placementRows, testimonialRows, stats] = await Promise.all([
    getDb().select({ count: count() }).from(enquiries),
    getDb().select({ count: count() }).from(placements),
    getDb().select({ count: count() }).from(testimonials),
    getAllStats(),
  ]);

  const latest = await getDb()
    .select()
    .from(enquiries)
    .orderBy(desc(enquiries.createdAt))
    .limit(5);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-[2.2rem] leading-tight text-ink-900">Overview</h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] text-graphite-600">
          Manage enquiries, placements, testimonials and the stat values shown across the site.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { label: "Enquiries", value: enquiryRows[0]?.count ?? 0, href: "/admin/enquiries" },
          { label: "Placements", value: placementRows[0]?.count ?? 0, href: "/admin/placements" },
          {
            label: "Testimonials",
            value: testimonialRows[0]?.count ?? 0,
            href: "/admin/testimonials",
          },
        ].map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-3xl border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300"
          >
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-graphite-500">
              {card.label}
            </p>
            <p className="mt-3 font-display text-[2.6rem] leading-none text-ink-900">{card.value}</p>
            <p className="mt-3 text-[0.82rem] text-accent-700">Manage →</p>
          </Link>
        ))}
      </div>

      <section className="rounded-3xl border border-sand-200 bg-white p-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[1.4rem] text-ink-900">Stat values</h2>
          <Link
            href="/admin/stats"
            className="text-[0.85rem] font-semibold text-accent-700 hover:text-accent-600"
          >
            Edit values
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card) => {
            const stat = stats.find((item) => item.key === card.key);
            return (
              <div key={card.key} className="rounded-2xl bg-sand-50 p-5">
                <p className="font-display text-[2rem] leading-none text-ink-900">
                  {stat?.value ?? 0}
                  {stat?.suffix ?? card.suffix}
                </p>
                <p className="mt-2 text-[0.85rem] text-graphite-600">{stat?.label ?? card.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-sand-200 bg-white p-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[1.4rem] text-ink-900">Latest enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-[0.85rem] font-semibold text-accent-700 hover:text-accent-600"
          >
            View all
          </Link>
        </div>
        <ul className="mt-5 divide-y divide-sand-200">
          {latest.length === 0 ? (
            <li className="py-4 text-[0.9rem] text-graphite-500">No enquiries yet.</li>
          ) : (
            latest.map((enquiry) => (
              <li key={enquiry.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-display text-[1.05rem] text-ink-900">{enquiry.name}</p>
                  <p className="text-[0.82rem] text-graphite-500">
                    {enquiry.email}
                    {enquiry.company ? ` · ${enquiry.company}` : ""}
                    {enquiry.role ? ` · ${enquiry.role}` : ""}
                  </p>
                </div>
                <span className="rounded-full bg-sand-100 px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-graphite-600">
                  {enquiry.status}
                </span>
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="rounded-3xl border border-sand-200 bg-white p-7">
        <h2 className="font-display text-[1.4rem] text-ink-900">Published content check</h2>
        <p className="mt-3 text-[0.92rem] text-graphite-600">
          Only published testimonials and placements appear on the public site. Toggle the
          published flag from the relevant admin page.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-[0.88rem]">
          <Link href="/admin/placements" className="text-accent-700 hover:text-accent-600">
            Manage placements →
          </Link>
          <Link href="/admin/testimonials" className="text-accent-700 hover:text-accent-600">
            Manage testimonials →
          </Link>
          <Link href="/" className="text-accent-700 hover:text-accent-600">
            View home page →
          </Link>
        </div>
      </section>
    </div>
  );
}
