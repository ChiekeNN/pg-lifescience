import { requireAdmin } from "@/lib/admin-guard";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { placements } from "@/db/schema";
import { deletePlacement, savePlacement } from "@/app/admin/actions";
import { Banner } from "@/app/admin/(dashboard)/Banner";
import { sectorColumns } from "@/content/sectors";
import { regions } from "@/content/stats";

export const dynamic = "force-dynamic";

const inputClass =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-[0.88rem] text-ink-900 outline-none transition-colors focus:border-accent-500";
const labelClass = "mb-1 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-graphite-500";

export default async function AdminPlacementsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await requireAdmin();
  const rows = await getDb().select().from(placements).orderBy(desc(placements.placedAt));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-[2.2rem] leading-tight text-ink-900">Placements</h1>
        <p className="mt-2 text-[0.95rem] text-graphite-600">
          These cards power the “Delivering Talent That Drives Innovation” grid on the Success
          Stories page.
        </p>
      </div>

      <Banner searchParams={searchParams} />

      <section className="rounded-3xl border border-sand-200 bg-white p-7">
        <h2 className="font-display text-[1.4rem] text-ink-900">Add a placement</h2>
        <form action={savePlacement} className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="new-role">
              Role title
            </label>
            <input id="new-role" name="roleTitle" required className={inputClass} placeholder="Chief Executive Officer" />
          </div>
          <div>
            <label className={labelClass} htmlFor="new-sector">
              Sector
            </label>
            <select id="new-sector" name="sector" required className={inputClass}>
              {sectorColumns.map((sector) => (
                <option key={sector.slug} value={sector.title}>
                  {sector.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="new-region">
              Region
            </label>
            <select id="new-region" name="region" required className={inputClass}>
              {regions.map((region) => (
                <option key={region.label} value={region.label}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="new-date">
              Date placed
            </label>
            <input id="new-date" name="placedAt" type="date" required className={inputClass} />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="new-summary">
              Summary
            </label>
            <textarea id="new-summary" name="summary" rows={3} className={inputClass} />
          </div>
          <div className="flex flex-wrap items-center gap-6 md:col-span-2">
            <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
              <input type="checkbox" name="isLeadership" className="h-4 w-4 accent-[#0c8b86]" />
              Leadership placement
            </label>
            <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
              <input type="checkbox" name="published" defaultChecked className="h-4 w-4 accent-[#0c8b86]" />
              Published
            </label>
            <button
              type="submit"
              className="ml-auto rounded-full bg-ink-900 px-5 py-2.5 text-[0.85rem] font-semibold text-sand-50 transition-colors hover:bg-accent-600"
            >
              Create placement
            </button>
          </div>
        </form>
      </section>

      <ul className="space-y-5">
        {rows.map((placement) => (
          <li key={placement.id} className="rounded-3xl border border-sand-200 bg-white p-7">
            <form action={savePlacement} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={placement.id} />
              <div>
                <label className={labelClass} htmlFor={`role-${placement.id}`}>
                  Role title
                </label>
                <input
                  id={`role-${placement.id}`}
                  name="roleTitle"
                  defaultValue={placement.roleTitle}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`sector-${placement.id}`}>
                  Sector
                </label>
                <input
                  id={`sector-${placement.id}`}
                  name="sector"
                  defaultValue={placement.sector}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`region-${placement.id}`}>
                  Region
                </label>
                <input
                  id={`region-${placement.id}`}
                  name="region"
                  defaultValue={placement.region}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`date-${placement.id}`}>
                  Date placed
                </label>
                <input
                  id={`date-${placement.id}`}
                  name="placedAt"
                  type="date"
                  defaultValue={String(placement.placedAt).slice(0, 10)}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass} htmlFor={`summary-${placement.id}`}>
                  Summary
                </label>
                <textarea
                  id={`summary-${placement.id}`}
                  name="summary"
                  rows={3}
                  defaultValue={placement.summary ?? ""}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-wrap items-center gap-6 md:col-span-2">
                <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
                  <input
                    type="checkbox"
                    name="isLeadership"
                    defaultChecked={placement.isLeadership}
                    className="h-4 w-4 accent-[#0c8b86]"
                  />
                  Leadership
                </label>
                <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
                  <input
                    type="checkbox"
                    name="published"
                    defaultChecked={placement.published}
                    className="h-4 w-4 accent-[#0c8b86]"
                  />
                  Published
                </label>
                <button
                  type="submit"
                  className="ml-auto rounded-full bg-ink-900 px-5 py-2.5 text-[0.85rem] font-semibold text-sand-50 transition-colors hover:bg-accent-600"
                >
                  Save changes
                </button>
              </div>
            </form>

            <form action={deletePlacement} className="mt-4 border-t border-sand-200 pt-4">
              <input type="hidden" name="id" value={placement.id} />
              <button
                type="submit"
                className="rounded-full border border-red-200 px-4 py-2 text-[0.8rem] font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                Delete placement
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
