import { requireAdmin } from "@/lib/admin-guard";
import { saveStat } from "@/app/admin/actions";
import { Banner } from "@/app/admin/(dashboard)/Banner";
import { getAllStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

const inputClass =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-[0.88rem] text-ink-900 outline-none transition-colors focus:border-accent-500";
const labelClass = "mb-1 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-graphite-500";

export default async function AdminStatsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await requireAdmin();
  const stats = await getAllStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-[2.2rem] leading-tight text-ink-900">Stat values</h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] text-graphite-600">
          These are the numbers behind every count-up counter on the site. The placeholder
          values shipped in <code>src/content/stats.ts</code> are seeded into the database on
          first run — edit them here.
        </p>
      </div>

      <Banner searchParams={searchParams} />

      <ul className="grid gap-5 md:grid-cols-2">
        {stats.map((stat) => (
          <li key={stat.key} className="rounded-3xl border border-sand-200 bg-white p-7">
            <form action={saveStat} className="space-y-4">
              <input type="hidden" name="key" value={stat.key} />
              <div>
                <label className={labelClass} htmlFor={`label-${stat.key}`}>
                  Label
                </label>
                <input
                  id={`label-${stat.key}`}
                  name="label"
                  defaultValue={stat.label}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelClass} htmlFor={`value-${stat.key}`}>
                    Value
                  </label>
                  <input
                    id={`value-${stat.key}`}
                    name="value"
                    type="number"
                    defaultValue={stat.value}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`prefix-${stat.key}`}>
                    Prefix
                  </label>
                  <input
                    id={`prefix-${stat.key}`}
                    name="prefix"
                    defaultValue={stat.prefix}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`suffix-${stat.key}`}>
                    Suffix
                  </label>
                  <input
                    id={`suffix-${stat.key}`}
                    name="suffix"
                    defaultValue={stat.suffix}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor={`description-${stat.key}`}>
                  Description
                </label>
                <textarea
                  id={`description-${stat.key}`}
                  name="description"
                  rows={2}
                  defaultValue={stat.description}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-ink-900 px-5 py-2.5 text-[0.85rem] font-semibold text-sand-50 transition-colors hover:bg-accent-600"
              >
                Save
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
