import { Check } from "lucide-react";

export type ServiceCardData = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  points: readonly string[];
};

export function ServiceCard({ service, index }: { service: ServiceCardData; index: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-ink-900 p-8 text-sand-50 shadow-[0_30px_70px_-42px_rgba(10,37,64,0.9)] transition-transform duration-500 hover:-translate-y-1.5">
      <span className="absolute right-7 top-6 font-display text-[3.5rem] leading-none text-white/8 select-none">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent-300">
        {service.tagline}
      </p>
      <h3 className="mt-4 font-display text-[1.6rem] leading-tight text-white">{service.name}</h3>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-white/65">{service.summary}</p>
      <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
        {service.points.map((point) => (
          <li key={point} className="flex gap-3 text-[0.9rem] text-white/75">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
