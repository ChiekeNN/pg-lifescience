"use client";

import { motion, useInView } from "framer-motion";
import { Globe } from "lucide-react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

export type RegionDatum = {
  label: string;
  value: number;
  note?: string;
};

export function RegionBar({
  regions,
  tone = "dark",
}: {
  regions: readonly RegionDatum[];
  tone?: "dark" | "light";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useHydratedReducedMotion();
  const isDark = tone === "dark";

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center">
      <ul className="space-y-7">
        {regions.map((region, index) => (
          <li key={region.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span
                className={`font-display text-[1.15rem] ${isDark ? "text-white" : "text-ink-900"}`}
              >
                {region.label}
              </span>
              <span
                className={`font-display text-[1.4rem] ${
                  isDark ? "text-accent-300" : "text-accent-700"
                }`}
              >
                {region.value}%
              </span>
            </div>
            <div
              className={`mt-3 h-2.5 w-full overflow-hidden rounded-full ${
                isDark ? "bg-white/10" : "bg-sand-200"
              }`}
            >
              <motion.div
                className={`h-full rounded-full ${
                  isDark ? "bg-accent-400" : "bg-accent-600"
                }`}
                initial={{ width: reduceMotion ? `${region.value}%` : "0%" }}
                animate={inView ? { width: `${region.value}%` } : { width: "0%" }}
                transition={{
                  duration: reduceMotion ? 0 : 1.1,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>
            {region.note ? (
              <p className={`mt-2 text-[0.82rem] ${isDark ? "text-white/45" : "text-graphite-500"}`}>
                {region.note}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <div
        className={`relative flex aspect-square items-center justify-center rounded-full border ${
          isDark ? "border-white/12 bg-white/5" : "border-sand-200 bg-white"
        }`}
      >
        <Globe
          aria-hidden="true"
          className={`h-16 w-16 ${isDark ? "text-accent-300" : "text-accent-600"}`}
          strokeWidth={1.1}
        />
        <div className="absolute inset-6 rounded-full border border-dashed border-accent-500/25" aria-hidden="true" />
        <p
          className={`absolute -bottom-6 text-center text-[0.8rem] ${
            isDark ? "text-white/50" : "text-graphite-500"
          }`}
        >
          Placements in 25+ countries
        </p>
      </div>
    </div>
  );
}
