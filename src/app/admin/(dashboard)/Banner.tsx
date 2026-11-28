import Link from "next/link";

export async function Banner({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const params = await searchParams;
  if (!params.error && !params.saved) return null;
  return (
    <div
      role="status"
      className={`rounded-2xl border px-5 py-4 text-[0.9rem] ${
        params.error
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-accent-300 bg-accent-100 text-accent-700"
      }`}
    >
      {params.error ?? "Changes saved."}
    </div>
  );
}

export function BackLink() {
  return (
    <Link
      href="/admin"
      className="text-[0.85rem] font-semibold text-accent-700 hover:text-accent-600"
    >
      ← Back to overview
    </Link>
  );
}
