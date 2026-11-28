import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "dark",
  align = "left",
  className = "",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  const isLight = tone === "light";
  const centered = align === "center";

  return (
    <Reveal className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow ? (
        <p className={isLight ? "eyebrow-light" : "eyebrow"}>
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] tracking-tight ${
          isLight ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <div
          className={`mt-5 text-[1.02rem] leading-relaxed ${
            isLight ? "text-white/70" : "text-graphite-600"
          }`}
        >
          {body}
        </div>
      ) : null}
      {children}
    </Reveal>
  );
}
