import { requireAdmin } from "@/lib/admin-guard";
import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { testimonials } from "@/db/schema";
import { deleteTestimonial, saveTestimonial } from "@/app/admin/actions";
import { Banner } from "@/app/admin/(dashboard)/Banner";

export const dynamic = "force-dynamic";

const inputClass =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-[0.88rem] text-ink-900 outline-none transition-colors focus:border-accent-500";
const labelClass = "mb-1 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-graphite-500";

export default async function AdminTestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await requireAdmin();
  const rows = await getDb().select().from(testimonials).orderBy(asc(testimonials.sortOrder));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-[2.2rem] leading-tight text-ink-900">Testimonials</h1>
        <p className="mt-2 text-[0.95rem] text-graphite-600">
          These quotes appear in the carousel on Home, Sectors and Services and Why Us, and in
          the grid on Success Stories.
        </p>
      </div>

      <Banner searchParams={searchParams} />

      <section className="rounded-3xl border border-sand-200 bg-white p-7">
        <h2 className="font-display text-[1.4rem] text-ink-900">Add a testimonial</h2>
        <form action={saveTestimonial} className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="t-name">
              Name
            </label>
            <input id="t-name" name="name" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="t-title">
              Title
            </label>
            <input id="t-title" name="title" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="t-company">
              Company
            </label>
            <input id="t-company" name="company" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="t-order">
              Sort order
            </label>
            <input
              id="t-order"
              name="sortOrder"
              type="number"
              defaultValue={rows.length + 1}
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="t-quote">
              Quote
            </label>
            <textarea id="t-quote" name="quote" rows={4} required className={inputClass} />
          </div>
          <div className="flex flex-wrap items-center gap-6 md:col-span-2">
            <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
              <input type="checkbox" name="published" defaultChecked className="h-4 w-4 accent-[#0c8b86]" />
              Published
            </label>
            <button
              type="submit"
              className="ml-auto rounded-full bg-ink-900 px-5 py-2.5 text-[0.85rem] font-semibold text-sand-50 transition-colors hover:bg-accent-600"
            >
              Create testimonial
            </button>
          </div>
        </form>
      </section>

      <ul className="space-y-5">
        {rows.map((testimonial) => (
          <li key={testimonial.id} className="rounded-3xl border border-sand-200 bg-white p-7">
            <form action={saveTestimonial} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={testimonial.id} />
              <div>
                <label className={labelClass} htmlFor={`name-${testimonial.id}`}>
                  Name
                </label>
                <input
                  id={`name-${testimonial.id}`}
                  name="name"
                  defaultValue={testimonial.name}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`title-${testimonial.id}`}>
                  Title
                </label>
                <input
                  id={`title-${testimonial.id}`}
                  name="title"
                  defaultValue={testimonial.title}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`company-${testimonial.id}`}>
                  Company
                </label>
                <input
                  id={`company-${testimonial.id}`}
                  name="company"
                  defaultValue={testimonial.company}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`order-${testimonial.id}`}>
                  Sort order
                </label>
                <input
                  id={`order-${testimonial.id}`}
                  name="sortOrder"
                  type="number"
                  defaultValue={testimonial.sortOrder}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass} htmlFor={`quote-${testimonial.id}`}>
                  Quote
                </label>
                <textarea
                  id={`quote-${testimonial.id}`}
                  name="quote"
                  rows={4}
                  defaultValue={testimonial.quote}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-wrap items-center gap-6 md:col-span-2">
                <label className="flex items-center gap-2 text-[0.85rem] text-graphite-700">
                  <input
                    type="checkbox"
                    name="published"
                    defaultChecked={testimonial.published}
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

            <form action={deleteTestimonial} className="mt-4 border-t border-sand-200 pt-4">
              <input type="hidden" name="id" value={testimonial.id} />
              <button
                type="submit"
                className="rounded-full border border-red-200 px-4 py-2 text-[0.8rem] font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                Delete testimonial
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
