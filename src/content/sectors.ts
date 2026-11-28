export const sectorsContent = {
  hero: {
    eyebrow: "Sectors and Services",
    headline: "Connecting Life Science Sectors with Top Talent",
    animatedLine: "Expert Life Science Recruitment",
    subtext: "We support life science organisations by delivering top talent.",
    image: "/images/sectors-lab.jpg",
  },
  market: {
    eyebrow: "The Market",
    heading: "The Life Sciences Industry Is Evolving",
    body: "Life science organisations are scaling faster than the talent market can supply them. Leadership hiring is hard because companies compete for a narrow pool of niche talent, and the people who have the rare combination of scientific depth and commercial judgement are rarely available.",
    points: [
      {
        title: "Skill shortages",
        body: "Specialist capability in computational biology, bioprocessing and cell & gene therapy sits in a very small talent pool.",
      },
      {
        title: "Cultural-fit concerns",
        body: "Scientific leaders assess culture and scientific credibility as carefully as they assess the opportunity itself.",
      },
      {
        title: "Longer vacancies",
        body: "Critical roles stay open for longer, putting programmes, launches and funding timelines under pressure.",
      },
    ],
    highlight: "83% of life science companies face challenges in finding skilled talent.",
    highlightSource: "Industry talent survey",
  },
  sectors: {
    eyebrow: "Sectors We Serve",
    heading: "Three sectors, one standard of search",
    body: "We concentrate on the areas where our consultants have real network depth, so you are talking to people who know the market rather than learning it on your behalf.",
  },
  services: {
    eyebrow: "Services",
    heading: "Tailored recruitment services, from leadership roles to long-term talent needs",
    body: "Whether you need a single leadership appointment, a cohort of hires to support a new programme, or a structured annual hiring plan, we shape the engagement around the outcome you need.",
  },
  process: {
    eyebrow: "Client-Centric Approach",
    heading: "Five steps, one accountable partner",
    body: "You get a dedicated consultant who stays with you from the first briefing to the first day in the seat — and well beyond it.",
  },
  candidate: {
    eyebrow: "Supporting Your Career Growth",
    heading: "A personalised approach to your next move",
    body: "We take time to understand your skills, aspirations and values, then introduce you to roles that genuinely fit. No blind CV forwarding, no mismatched briefs — just considered introductions to organisations where you can do your best work.",
    points: [
      "A dedicated consultant who understands your background",
      "Roles matched to your skills, aspirations and values",
      "Straight talking feedback at every stage",
    ],
    ctaLabel: "Register your profile",
    ctaHref: "/contact",
  },
} as const;

export const sectorColumns = [
  {
    slug: "life-science-research",
    title: "Life Science Research",
    icon: "flask",
    description:
      "Research organisations, tool companies and platform innovators building the next generation of discovery.",
    items: [
      "Drug Discovery",
      "Bioinformatics",
      "AI & Computational Biology",
      "Multi-omics",
      "Bioprocess & Analytical Tools",
      "Synthetic Biology",
    ],
    href: "/sectors-and-services#life-science-research",
  },
  {
    slug: "pharmaceutical-services",
    title: "Pharmaceutical Services",
    icon: "layers",
    description:
      "The organisations that make, move and deliver medicines — from packaging and CDMO partners to drug delivery device innovators.",
    items: [
      "Pharma Packaging",
      "CDMO",
      "Drug Delivery Devices",
    ],
    href: "/sectors-and-services#pharmaceutical-services",
  },
  {
    slug: "biotechnology-therapeutics",
    title: "Biotechnology & Therapeutics",
    icon: "dna",
    description:
      "Therapeutic developers and manufacturing specialists turning biology into approved, scalable medicines.",
    items: [
      "Cell & Gene Therapy",
      "Biologics",
      "Small Molecules",
      "Large Molecules",
      "Rare Disease, Oncology, Neurology & Metabolic Disorders",
    ],
    href: "/sectors-and-services#biotechnology-therapeutics",
  },
] as const;

export const serviceModels = [
  {
    slug: "partnership-model",
    name: "Partnership Model",
    tagline: "One dedicated partner",
    summary:
      "A dedicated partner for urgent, confidential or high-priority roles — acting as an extension of your team rather than an outside agency.",
    points: [
      "One senior contact who knows your organisation",
      "Confidential and discreet handling of sensitive hires",
      "Priority shortlists with a rolling pipeline",
    ],
  },
  {
    slug: "multi-hire-model",
    name: "Multi-Hire Model",
    tagline: "Several searches in parallel",
    summary:
      "Several searches run in parallel for scaling teams or new projects, with shared intelligence across every live brief.",
    points: [
      "Parallel campaigns across multiple disciplines",
      "Shared market intelligence between searches",
      "Capacity planning for launch and scale-up phases",
    ],
  },
  {
    slug: "subscription-model",
    name: "Subscription Model",
    tagline: "A set annual hiring plan",
    summary:
      "A set annual hiring plan with cost-effective pricing in exchange for a long-term commitment to your talent programme.",
    points: [
      "Predictable, agreed annual hiring plan",
      "Cost-effective pricing for committed volume",
      "A retained team that learns your organisation deeply",
    ],
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Client Process",
    body: "We start with a detailed briefing on your mission, values and role requirements, so we understand the brief as deeply as you do.",
  },
  {
    number: "02",
    title: "Defining Your Model",
    body: "We recommend the collaboration model that fits the role, the urgency and the scale of your plan — then agree it with you.",
  },
  {
    number: "03",
    title: "Search Campaign",
    body: "We combine technology, life science networks and proactive headhunting, and we stay a partner until the hire is secured.",
  },
  {
    number: "04",
    title: "Shortlist & Interviews",
    body: "We deliver a curated candidate list with a clear rationale for each person, plus interview support throughout the process.",
  },
  {
    number: "05",
    title: "Onboarding & Aftercare",
    body: "We help with a smooth transition into the role and stay in touch to support long-term retention and success.",
  },
] as const;
