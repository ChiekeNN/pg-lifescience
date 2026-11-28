/**
 * Testimonials are seeded into the database so they can be edited from
 * /admin/testimonials. These are placeholder quotes written for the build —
 * replace them with approved partner wording before launch.
 */

export type TestimonialSeed = {
  name: string;
  title: string;
  company: string;
  quote: string;
  sortOrder: number;
  published: boolean;
};

export const testimonialSeeds: TestimonialSeed[] = [
  {
    name: "Marc Centrella",
    title: "CEO",
    company: "Cellular Engineering Technologies",
    quote:
      "PG Life Sciences understood the science behind the brief before they ever reached out to candidates. That level of preparation changed the conversations we had in the room.",
    sortOrder: 1,
    published: true,
  },
  {
    name: "Jérôme Dubos",
    title: "Former VP HR",
    company: "DNA Script",
    quote:
      "They ran a genuinely tailored search rather than recycling a database. Every candidate arrived with a clear rationale for why the role was right for them.",
    sortOrder: 2,
    published: true,
  },
  {
    name: "Heidi Kingdon Jones",
    title: "CBO",
    company: "DefiniGEN",
    quote:
      "Commercial leadership hires are only as good as the market knowledge behind them. PG gave us a shortlist we trusted from day one, and the appointment landed quickly.",
    sortOrder: 3,
    published: true,
  },
  {
    name: "David Rigterink",
    title: "CEO",
    company: "Cytomos",
    quote:
      "An unusual level of diligence. They challenged our brief, sharpened the role profile and stayed close until the new hire was in place.",
    sortOrder: 4,
    published: true,
  },
  {
    name: "Mike DeMayo",
    title: "SVP Sales & Support",
    company: "Ansa Biotechnologies",
    quote:
      "We needed commercial and support leaders who could sell complex science. PG mapped the right networks and introduced people we would never have reached ourselves.",
    sortOrder: 5,
    published: true,
  },
  {
    name: "Felix Dobbs",
    title: "CEO",
    company: "Broken String Biosciences",
    quote:
      "From first briefing to offer accepted, the process was calm and transparent. Communication was excellent at every step.",
    sortOrder: 6,
    published: true,
  },
  {
    name: "Mike Stadnisky",
    title: "MD",
    company: "Thiessen Capital",
    quote:
      "They balance insight with discretion. We discussed sensitive leadership moves with confidence that the information would stay where it belonged.",
    sortOrder: 7,
    published: true,
  },
];
