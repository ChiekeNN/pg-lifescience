/**
 * Stat counters.
 *
 * PLACEHOLDER VALUES — the live site animates these counters, so the numbers
 * below are the values we ship with. Swap them for your approved figures and
 * the counters will pick them up everywhere they are used (Home, Sectors and
 * Services, Success Stories and the Admin panel).
 */

export type StatKey =
  | "search-success-rate"
  | "weeks-to-fill"
  | "placements"
  | "countries"
  | "senior-leaders-placed"
  | "recruitment-audits"
  | "years-experience";

export type StatDefinition = {
  key: StatKey;
  label: string;
  value: number;
  suffix: string;
  prefix: string;
  description: string;
};

export const statDefinitions: StatDefinition[] = [
  {
    key: "search-success-rate",
    label: "Search success rate",
    value: 95,
    suffix: "%",
    prefix: "",
    description: "Assignments closed with a hire that stayed in the seat.",
  },
  {
    key: "weeks-to-fill",
    label: "Weeks to fill",
    value: 6,
    suffix: " wks",
    prefix: "",
    description: "Average time to fill senior and leadership positions.",
  },
  {
    key: "placements",
    label: "Life science placements",
    value: 1200,
    suffix: "+",
    prefix: "",
    description: "Executives and specialists placed since we opened our doors.",
  },
  {
    key: "countries",
    label: "Countries",
    value: 25,
    suffix: "+",
    prefix: "",
    description: "Countries where we have successfully placed talent.",
  },
  {
    key: "senior-leaders-placed",
    label: "Senior leaders placed",
    value: 850,
    suffix: "+",
    prefix: "",
    description: "C-suite and VP appointments made across life sciences.",
  },
  {
    key: "recruitment-audits",
    label: "Recruitment audits",
    value: 120,
    suffix: "+",
    prefix: "",
    description: "Structured talent audits delivered for scaling organisations.",
  },
  {
    key: "years-experience",
    label: "Years in life sciences",
    value: 12,
    suffix: "+",
    prefix: "",
    description: "Focused exclusively on the life science and healthcare market.",
  },
];

export const statByKey = (key: StatKey): StatDefinition =>
  statDefinitions.find((stat) => stat.key === key) ?? statDefinitions[0];

export const homeStats: StatKey[] = [
  "search-success-rate",
  "weeks-to-fill",
  "placements",
  "countries",
];

export const successStats: StatKey[] = [
  "senior-leaders-placed",
  "recruitment-audits",
  "years-experience",
];

export const regions = [
  { label: "North America", value: 60, note: "United States, Canada, Mexico" },
  { label: "Europe", value: 30, note: "UK, Ireland, Benelux, DACH, Nordics" },
  { label: "APAC", value: 5, note: "Australia, Singapore, Japan" },
  { label: "MENA", value: 5, note: "UAE, Saudi Arabia, Israel" },
] as const;
