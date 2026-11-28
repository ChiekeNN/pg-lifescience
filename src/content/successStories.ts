export const successContent = {
  hero: {
    eyebrow: "Success Stories",
    heading: "Our Success Stories — Real Results, Real Impact.",
    body: "We have filled critical roles worldwide, driving innovation and impact. Explore our case studies, placements and testimonials to see what that looks like in practice.",
    image: "/images/success-hero.jpg",
  },
  testimonials: {
    eyebrow: "In Our Partners Words",
    heading: "What our partners say",
    body: "Placeholder quotes — approved partner wording will replace these before launch.",
  },
  placements: {
    eyebrow: "Delivering Talent That Drives Innovation",
    heading: "Recent placements",
    body: "A selection of recent leadership and specialist placements across our three sectors.",
    note: "These are leadership and specialist placements made for life science organisations worldwide.",
  },
  proof: {
    eyebrow: "Our Proven Success",
    heading: "Numbers we are happy to stand behind",
  },
  globe: {
    eyebrow: "Placing Talent Across the Globe",
    heading: "Where our placements land",
    body: "Our searches cross regions as easily as they cross disciplines, with the majority of placements in the markets where life science investment is concentrated.",
    callout: "We have placed talent in more than 25 countries.",
  },
  cta: {
    heading: "Let us find the person who moves you forward",
    body: "Share your brief and we will come back with a considered, market-informed view of the talent available.",
    primaryLabel: "Speak to a Consultant",
    primaryHref: "/contact",
    secondaryLabel: "Why PG Life Sciences",
    secondaryHref: "/why-us",
  },
} as const;

export const placementSeeds = [
  {
    roleTitle: "Chief Executive Officer",
    sector: "Biotechnology & Therapeutics",
    region: "North America",
    placedAt: "2025-09-12",
    summary:
      "Led the search for a commercial-stage biotech CEO to take a cell & gene therapy platform from pivotal trial into launch.",
    isLeadership: true,
    published: true,
  },
  {
    roleTitle: "VP, Clinical Development",
    sector: "Pharmaceutical Services",
    region: "Europe",
    placedAt: "2025-07-28",
    summary:
      "Appointed a clinical development leader for a CDMO expanding its advanced therapy capacity across Ireland and the Netherlands.",
    isLeadership: true,
    published: true,
  },
  {
    roleTitle: "Head of Bioinformatics",
    sector: "Life Science Research",
    region: "North America",
    placedAt: "2025-06-03",
    summary:
      "Identified a computational biology leader to build an in-house data science function for a multi-omics platform company.",
    isLeadership: false,
    published: true,
  },
  {
    roleTitle: "Director, Regulatory Affairs",
    sector: "Pharmaceutical Services",
    region: "MENA",
    placedAt: "2025-04-17",
    summary:
      "Recruited a regulatory director to support a drug delivery device manufacturer entering new markets across the Gulf.",
    isLeadership: false,
    published: true,
  },
  {
    roleTitle: "Chief Scientific Officer",
    sector: "Biotechnology & Therapeutics",
    region: "APAC",
    placedAt: "2025-02-10",
    summary:
      "Partnered with a biotech scale-up to appoint a scientific leader with rare disease and oncology specialisms.",
    isLeadership: true,
    published: true,
  },
  {
    roleTitle: "Senior Bioprocess Scientist",
    sector: "Life Science Research",
    region: "Europe",
    placedAt: "2024-11-22",
    summary:
      "Filled a specialist bioprocess role for an analytical tools supplier scaling into a new European production site.",
    isLeadership: false,
    published: true,
  },
] as const;
