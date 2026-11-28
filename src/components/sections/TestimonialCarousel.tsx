"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

export type TestimonialItem = {
  id: number | string;
  name: string;
  title: string;
  company: string;
  quote: string;
};

export function TestimonialCarousel({
  testimonials,
  tone = "light",
  label = "Partner testimonials",
}: {
  testimonials: TestimonialItem[];
  tone?: "light" | "dark";
  label?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useHydratedReducedMotion();
  const isDark = tone === "dark";

  const total = testimonials.length;
  const go = useCallback(
    (direction: number) => {
      if (total === 0) return;
      setIndex((current) => (current + direction + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (paused || reduceMotion || total < 2) return;
    const timer = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(timer);
  }, [go, paused, reduceMotion, total]);

  if (total === 0) return null;

  const active = testimonials[index];

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border p-8 md:p-12 ${
        isDark ? "border-white/12 bg-ink-900" : "border-sand-200 bg-white"
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <Quote
        aria-hidden="true"
        className={`absolute right-8 top-8 h-12 w-12 ${isDark ? "text-white/10" : "text-ink-900/8"}`}
      />

      <div className="min-h-[16rem] sm:min-h-[13rem]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={active.id}
            data-reveal
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
          >
            <blockquote
              className={`font-display text-[clamp(1.25rem,2.4vw,1.8rem)] leading-[1.4] ${
                isDark ? "text-white" : "text-ink-900"
              }`}
            >
              “{active.quote}”
            </blockquote>
            <figcaption
              className={`mt-8 flex flex-col gap-1 border-t pt-6 ${
                isDark ? "border-white/12" : "border-sand-200"
              }`}
            >
              <span
                className={`font-display text-[1.05rem] ${isDark ? "text-white" : "text-ink-900"}`}
              >
                {active.name}
              </span>
              <span className={`text-[0.88rem] ${isDark ? "text-white/60" : "text-graphite-500"}`}>
                {active.title}, {active.company}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <ul className="flex items-center gap-2" aria-hidden="true">
          {testimonials.map((item, itemIndex) => (
            <li
              key={item.id}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                itemIndex === index
                  ? isDark
                    ? "w-8 bg-accent-400"
                    : "w-8 bg-accent-600"
                  : isDark
                    ? "w-1.5 bg-white/25"
                    : "w-1.5 bg-ink-900/20"
              }`}
            />
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 ${
              isDark
                ? "border-white/20 text-white hover:border-accent-300 hover:bg-white/10"
                : "border-sand-300 text-ink-900 hover:border-accent-500 hover:text-accent-700"
            }`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 ${
              isDark
                ? "border-white/20 text-white hover:border-accent-300 hover:bg-white/10"
                : "border-sand-300 text-ink-900 hover:border-accent-500 hover:text-accent-700"
            }`}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
