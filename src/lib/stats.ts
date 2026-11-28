import { getDb } from "@/db";
import { siteStats } from "@/db/schema";
import { eq, inArray } from "drizzle-orm";
import { statByKey, statDefinitions, type StatDefinition, type StatKey } from "@/content/stats";

/**
 * Stat values are editable from /admin/stats. If the database is empty or
 * unreachable we fall back to the placeholder values in content/stats.ts so
 * the site never renders blank counters.
 */
export async function getStats(keys: StatKey[]): Promise<StatDefinition[]> {
  try {
    const rows = await getDb()
      .select()
      .from(siteStats)
      .where(inArray(siteStats.key, keys as string[]));

    return keys.map((key) => {
      const row = rows.find((item) => item.key === key);
      const fallback = statByKey(key);
      if (!row) return fallback;
      return {
        key,
        label: row.label || fallback.label,
        value: row.value,
        suffix: row.suffix ?? fallback.suffix,
        prefix: row.prefix ?? fallback.prefix,
        description: row.description ?? fallback.description,
      };
    });
  } catch {
    return keys.map((key) => statByKey(key));
  }
}

export async function getAllStats(): Promise<StatDefinition[]> {
  try {
    const rows = await getDb().select().from(siteStats);
    return statDefinitions.map((fallback) => {
      const row = rows.find((item) => item.key === fallback.key);
      if (!row) return fallback;
      return {
        key: fallback.key,
        label: row.label || fallback.label,
        value: row.value,
        suffix: row.suffix ?? fallback.suffix,
        prefix: row.prefix ?? fallback.prefix,
        description: row.description ?? fallback.description,
      };
    });
  } catch {
    return statDefinitions;
  }
}

export async function getStatByKey(key: StatKey): Promise<StatDefinition> {
  try {
    const rows = await getDb().select().from(siteStats).where(eq(siteStats.key, key)).limit(1);
    const row = rows[0];
    const fallback = statByKey(key);
    if (!row) return fallback;
    return {
      key,
      label: row.label || fallback.label,
      value: row.value,
      suffix: row.suffix ?? fallback.suffix,
      prefix: row.prefix ?? fallback.prefix,
      description: row.description ?? fallback.description,
    };
  } catch {
    return statByKey(key);
  }
}
