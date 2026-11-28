import { Reveal } from "@/components/ui/Reveal";

export type ProcessStepData = {
  number: string;
  title: string;
  body: string;
};

export function ProcessStep({
  step,
  index,
  total,
}: {
  step: ProcessStepData;
  index: number;
  total: number;
}) {
  const isLast = index === total - 1;

  return (
    <Reveal delay={index * 0.08} className="relative">
      <div className="relative pl-16 md:pl-0">
        <span
          aria-hidden="true"
          className="absolute left-0 top-1 hidden h-11 w-11 place-items-center rounded-full border border-accent-500/40 bg-sand-50 font-display text-[0.95rem] font-semibold text-accent-700 md:grid"
        >
          {step.number}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-[1.35rem] top-12 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent-500/50 to-transparent md:block"
          style={{ display: isLast ? "none" : undefined }}
        />
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-ink-900 font-display text-[0.95rem] font-semibold text-accent-300 md:hidden"
        >
          {step.number}
        </span>
        <h3 className="font-display text-[1.45rem] leading-tight text-ink-900">{step.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-graphite-600">{step.body}</p>
      </div>
    </Reveal>
  );
}
