import type { ReactNode } from "react";
import Link from "next/link";
import { signOutAction } from "@/app/admin/auth-actions";
import { requireAdmin } from "@/lib/admin-guard";
import { ensureSeedData } from "@/lib/seed";

const navItems = [
  { label: "Overview", href: "/admin" },
  { label: "Enquiries", href: "/admin/enquiries" },
  { label: "Placements", href: "/admin/placements" },
  { label: "Testimonials", href: "/admin/testimonials" },
  { label: "Stat values", href: "/admin/stats" },
];

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  await ensureSeedData();
  const user = await requireAdmin();

  return (
    <div className="min-h-screen bg-sand-100">
      <header className="border-b border-sand-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-900 font-display text-sm font-semibold text-accent-300">
              PG
            </span>
            <div>
              <p className="font-display text-[1.05rem] leading-tight text-ink-900">
                PG Life Sciences — Admin
              </p>
              <p className="text-[0.75rem] text-graphite-500">Signed in as {user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-sand-300 px-4 py-2 text-[0.8rem] font-semibold text-ink-900 transition-colors hover:border-accent-500 hover:text-accent-700"
            >
              View site
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-full bg-ink-900 px-4 py-2 text-[0.8rem] font-semibold text-sand-50 transition-colors hover:bg-accent-600"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        <nav aria-label="Admin sections" className="mx-auto max-w-7xl px-5 md:px-8">
          <ul className="flex flex-wrap gap-2 pb-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block rounded-full px-4 py-2 text-[0.85rem] font-medium text-graphite-600 transition-colors hover:bg-sand-100 hover:text-ink-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">{children}</main>
    </div>
  );
}
