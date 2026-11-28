import { requireAdmin } from "@/lib/admin-guard";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { deleteEnquiry, updateEnquiryStatus } from "@/app/admin/actions";
import { Banner } from "@/app/admin/(dashboard)/Banner";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  new: "bg-accent-100 text-accent-700",
  read: "bg-sand-200 text-graphite-700",
  archived: "bg-ink-900 text-accent-300",
};

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await requireAdmin();
  const rows = await getDb().select().from(enquiries).orderBy(desc(enquiries.createdAt));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-[2.2rem] leading-tight text-ink-900">Enquiries</h1>
        <p className="mt-2 text-[0.95rem] text-graphite-600">
          Every submission from the “Speak to a Consultant” forms.
        </p>
      </div>

      <Banner searchParams={searchParams} />

      {rows.length === 0 ? (
        <div className="rounded-3xl border border-sand-200 bg-white p-10 text-center">
          <p className="font-display text-[1.3rem] text-ink-900">No enquiries yet</p>
          <p className="mt-2 text-[0.92rem] text-graphite-500">
            Submissions from the contact forms will appear here.
          </p>
        </div>
      ) : (
        <ul className="space-y-5">
          {rows.map((enquiry) => (
            <li key={enquiry.id} className="rounded-3xl border border-sand-200 bg-white p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-[1.3rem] text-ink-900">{enquiry.name}</h2>
                  <p className="mt-1 text-[0.85rem] text-graphite-500">
                    {enquiry.email}
                    {enquiry.phone ? ` · ${enquiry.phone}` : ""}
                    {enquiry.company ? ` · ${enquiry.company}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${
                      statusStyles[enquiry.status] ?? statusStyles.new
                    }`}
                  >
                    {enquiry.status}
                  </span>
                  <time
                    dateTime={enquiry.createdAt.toISOString()}
                    className="text-[0.78rem] text-graphite-400"
                  >
                    {enquiry.createdAt.toLocaleString("en-GB")}
                  </time>
                </div>
              </div>

              {enquiry.role ? (
                <p className="mt-3 inline-block rounded-full bg-sand-100 px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-graphite-600">
                  {enquiry.role}
                </p>
              ) : null}

              <p className="mt-4 whitespace-pre-wrap text-[0.95rem] leading-relaxed text-graphite-700">
                {enquiry.message}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-sand-200 pt-5">
                {enquiry.cvName ? (
                  <a
                    href={`/api/admin/enquiries/${enquiry.id}/cv`}
                    className="rounded-full border border-accent-500/40 px-4 py-2 text-[0.8rem] font-semibold text-accent-700 transition-colors hover:bg-accent-100"
                  >
                    Download CV ({enquiry.cvName})
                  </a>
                ) : (
                  <span className="text-[0.8rem] text-graphite-400">No CV attached</span>
                )}

                <form action={updateEnquiryStatus}>
                  <input type="hidden" name="id" value={enquiry.id} />
                  <input
                    type="hidden"
                    name="status"
                    value={enquiry.status === "new" ? "read" : enquiry.status === "read" ? "archived" : "new"}
                  />
                  <button
                    type="submit"
                    className="rounded-full border border-sand-300 px-4 py-2 text-[0.8rem] font-semibold text-graphite-700 transition-colors hover:border-accent-500 hover:text-accent-700"
                  >
                    Mark as {enquiry.status === "new" ? "read" : enquiry.status === "read" ? "archived" : "new"}
                  </button>
                </form>

                <form action={deleteEnquiry}>
                  <input type="hidden" name="id" value={enquiry.id} />
                  <button
                    type="submit"
                    className="rounded-full border border-red-200 px-4 py-2 text-[0.8rem] font-semibold text-red-600 transition-colors hover:bg-red-50"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
