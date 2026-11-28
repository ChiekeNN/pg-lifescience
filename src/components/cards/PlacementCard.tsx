import { MapPin } from "lucide-react";
import type { Placement } from "@/db/schema";
import { Reveal } from "@/components/ui/Reveal";

function formatDate(value: string | Date) {
  const date = typeof value === "string" ? new Date(`${value}T00:00:00Z`) : value;
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function PlacementCard({
  placement,
  index = 0,
}: {
  placement: Pick<Placement, "roleTitle" | "sector" | "region" | "placedAt" | "summary" | "isLeadership">;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-sand-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-300 hover:shadow-[0_26px_56px_-34px_rgba(10,37,64,0.42)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-100 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-accent-700">
            {placement.sector}
          </span>
          {placement.isLeadership ? (
            <span className="rounded-full bg-ink-900 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-accent-300">
              Leadership
            </span>
          ) : null}
        </div>
        <h3 className="mt-5 font-display text-[1.35rem] leading-tight text-ink-900">
          {placement.roleTitle}
        </h3>
        <div className="mt-3 flex items-center gap-2 text-[0.85rem] text-graphite-500">
          <MapPin className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
          {placement.region}
          <span aria-hidden="true" className="text-sand-300">
            /
          </span>
          <time dateTime={String(placement.placedAt)}>{formatDate(placement.placedAt)}</time>
        </div>
        {placement.summary ? (
          <p className="mt-4 text-[0.92rem] leading-relaxed text-graphite-600">
            {placement.summary}
          </p>
        ) : null}
      </article>
    </Reveal>
  );
}
