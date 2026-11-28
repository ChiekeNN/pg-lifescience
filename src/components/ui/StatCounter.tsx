"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type StatCounterProps = {
  value: number;
  label: string;
  description?: string;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  tone?: "dark" | "light";
  className?: string;
};

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/** Frame timestamps can precede the effect start when a frame is delayed. */
export function getCounterProgress(now: number, start: number, durationMs: number): number {
  if (durationMs <= 0) return 1;
  return Math.max(0, Math.min((now - start) / durationMs, 1));
}

/**
 * Count-up counter that animates the first time it scrolls into view.
 *
 * The real value is rendered on the server (so crawlers and visitors without
 * JavaScript never see a zero) and the count-up runs once the element is in
 * view. With reduced motion enabled the value simply stays put.
 */
export function StatCounter({
  value,
  label,
  description,
  suffix = "",
  prefix = "",
  durationMs = 1600,
  tone = "dark",
  className = "",
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const step = getCounterProgress(now, start, durationMs);
      setProgress(step);
      if (step < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, durationMs]);

  const display = progress === null ? value : Math.round(easeOutExpo(progress) * value);
  const isLight = tone === "light";

  return (
    <div
      ref={ref}
      className={`group relative flex flex-col gap-2 border-t pt-6 ${
        isLight ? "border-white/20" : "border-ink-900/15"
      } ${className}`}
    >
      <p
        className={`font-display text-[clamp(2.4rem,5vw,3.5rem)] leading-none tracking-tight ${
          isLight ? "text-white" : "text-ink-900"
        }`}
      >
        <span className="sr-only">{value}</span>
        <span aria-hidden="true">{`${prefix}${display.toLocaleString("en-US")}${suffix}`}</span>
      </p>
      <p
        className={`text-[0.95rem] font-semibold ${
          isLight ? "text-accent-300" : "text-ink-800"
        }`}
      >
        {label}
      </p>
      {description ? (
        <p
          className={`text-[0.9rem] leading-relaxed ${
            isLight ? "text-white/60" : "text-graphite-500"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
