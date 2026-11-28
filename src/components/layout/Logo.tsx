import Link from "next/link";

export function Logo({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const primary = tone === "light" ? "#F8F7F3" : "#0A2540";
  const accent = tone === "light" ? "#3FC0BA" : "#0C8B86";

  return (
    <Link
      href="/"
      aria-label="PG Life Sciences — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-500 group-hover:rotate-6"
        style={{ backgroundColor: primary }}
      >
        <svg viewBox="0 0 40 40" className="h-10 w-10">
          <path
            d="M13 9c0 7 14 7 14 14S13 30 13 30"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M27 9c0 7-14 7-14 14s14 7 14 7"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.05rem] font-semibold tracking-tight"
          style={{ color: primary }}
        >
          PG Life Sciences
        </span>
        <span
          className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.26em]"
          style={{ color: tone === "light" ? "#7FD8D3" : "#5F6B78" }}
        >
          Executive Search
        </span>
      </span>
    </Link>
  );
}
