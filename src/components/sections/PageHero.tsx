import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { Reveal } from "@/components/ui/Reveal";
import { ActionLink } from "@/components/ui/ActionLink";
import { ArrowDown } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  heading: string;
  animatedLine?: string;
  body?: string;
  image?: string;
  children?: React.ReactNode;
  showScrollCue?: boolean;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  align?: "left" | "center";
};

export function PageHero({
  eyebrow,
  heading,
  animatedLine,
  body,
  image,
  children,
  showScrollCue = false,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  align = "left",
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section className="relative overflow-hidden bg-ink-950 pb-20 pt-32 md:pb-28 md:pt-40">
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[65%_center] opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-ink-950/30"
          />
        </>
      ) : (
        <>
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent-600/15 blur-3xl"
          />
        </>
      )}

      <div className={`relative container-pg ${centered ? "text-center" : ""}`}>
        <Reveal>
          <p className="eyebrow-light">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-60" />
            {eyebrow}
          </p>
        </Reveal>

        <AnimatedHeadline
          text={heading}
          className={`mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] tracking-tight text-white ${
            centered ? "mx-auto" : ""
          }`}
        />

        {animatedLine ? (
          <AnimatedHeadline
            as="p"
            text={animatedLine}
            delay={0.45}
            className={`mt-5 font-display text-[clamp(1.35rem,3vw,2.1rem)] italic leading-snug text-accent-300 ${
              centered ? "mx-auto" : ""
            }`}
          />
        ) : null}

        {body ? (
          <Reveal delay={0.2}>
            <p
              className={`mt-7 max-w-2xl text-[1.05rem] leading-relaxed text-white/70 ${
                centered ? "mx-auto" : ""
              }`}
            >
              {body}
            </p>
          </Reveal>
        ) : null}

        {primaryLabel && primaryHref ? (
          <Reveal delay={0.3}>
            <div
              className={`mt-10 flex flex-wrap items-center gap-4 ${centered ? "justify-center" : ""}`}
            >
              <ActionLink href={primaryHref} variant="accent">
                {primaryLabel}
              </ActionLink>
              {secondaryLabel && secondaryHref ? (
                <ActionLink href={secondaryHref} variant="light">
                  {secondaryLabel}
                </ActionLink>
              ) : null}
            </div>
          </Reveal>
        ) : null}

        {children}

        {showScrollCue ? (
          <div
            aria-hidden="true"
            className="mt-16 hidden items-center gap-3 text-[0.7rem] uppercase tracking-[0.25em] text-white/40 lg:flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
              <ArrowDown className="h-4 w-4" />
            </span>
            Scroll to explore
          </div>
        ) : null}
      </div>
    </section>
  );
}
