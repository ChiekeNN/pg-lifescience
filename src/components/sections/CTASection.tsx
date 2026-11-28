import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection({
  eyebrow = "Get in touch",
  heading,
  body,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow?: string;
  heading: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 md:py-28">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-600/20 blur-3xl"
      />
      <div className="relative container-pg">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-light justify-center">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-60" />
            {eyebrow}
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.08] text-white">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-white/70">
            {body}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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
      </div>
    </section>
  );
}
