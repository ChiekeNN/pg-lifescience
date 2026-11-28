import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal } from "@/components/ui/Reveal";
import { getStats } from "@/lib/stats";
import type { StatKey } from "@/content/stats";

export async function StatBand({
  keys,
  tone = "dark",
  columns = 4,
}: {
  keys: StatKey[];
  tone?: "dark" | "light";
  columns?: 3 | 4;
}) {
  const stats = await getStats(keys);
  const isDark = tone === "dark";

  return (
    <div
      className={`grid gap-x-10 gap-y-12 ${
        columns === 3
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : "sm:grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {stats.map((stat, index) => (
        <Reveal key={stat.key} delay={index * 0.08}>
          <StatCounter
            value={stat.value}
            label={stat.label}
            description={stat.description}
            suffix={stat.suffix}
            prefix={stat.prefix}
            tone={isDark ? "light" : "dark"}
          />
        </Reveal>
      ))}
    </div>
  );
}
