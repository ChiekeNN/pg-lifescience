import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DnaIcon, FlaskIcon, LayersIcon } from "@/components/ui/Icons";

const icons = {
  flask: FlaskIcon,
  layers: LayersIcon,
  dna: DnaIcon,
} as const;

export type SectorCardData = {
  slug: string;
  title: string;
  description: string;
  items: readonly string[];
  href: string;
  icon: keyof typeof icons;
};

export function SectorCard({ sector }: { sector: SectorCardData }) {
  const Icon = icons[sector.icon];

  return (
    <article
      id={sector.slug}
      className="group relative flex h-full flex-col rounded-3xl border border-sand-200 bg-white p-8 shadow-[0_1px_0_rgba(10,37,64,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-accent-300 hover:shadow-[0_28px_60px_-34px_rgba(10,37,64,0.45)]"
    >
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-900 text-accent-300 transition-colors duration-500 group-hover:bg-accent-600 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-[1.5rem] leading-tight text-ink-900">{sector.title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-graphite-600">{sector.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {sector.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-sand-200 bg-sand-50 px-3.5 py-1.5 text-[0.78rem] font-medium text-graphite-700"
          >
            {item}
          </li>
        ))}
      </ul>
      <Link
        href={sector.href}
        className="mt-8 inline-flex items-center gap-2 text-[0.85rem] font-semibold text-accent-700 transition-colors duration-300 hover:text-accent-600"
      >
        Explore {sector.title}
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}
