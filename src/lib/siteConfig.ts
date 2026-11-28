/**
 * Single source of truth for brand, contact details and navigation.
 * Edit this file (and nothing else) to change phone, email or address.
 */

export const siteConfig = {
  name: "PG Life Sciences",
  legalName: "PG Life Sciences",
  tagline: "Connecting Minds, Shaping Futures.",
  description:
    "PG Life Sciences is an executive search consultancy for life science organisations, connecting top talent with pioneering companies across research, pharma services and biotechnology.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pglifesciences.com",
  locale: "en_US",
  phone: "(202) 677-7268",
  phoneHref: "+12026777268",
  email: "info@pglifesciences.com",
  address: {
    line1: "800 Maine Ave SW #200",
    city: "Washington",
    region: "DC",
    postalCode: "20024",
    country: "US",
    countryName: "United States",
    full: "800 Maine Ave SW #200, Washington, DC 20024",
  },
  linkedin: "https://www.linkedin.com/company/pg-life-sciences/",
  coordinates: { lat: 38.8996, lng: -77.0199 },
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-77.0450%2C38.8890%2C-76.9950%2C38.9100&layer=mapnik&marker=38.8996%2C-77.0199",
  mapLinkUrl:
    "https://www.openstreetmap.org/?mlat=38.8996&mlon=-77.0199#map=16/38.8996/-77.0199",
  copyrightStart: 2020,
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Sectors and Services", href: "/sectors-and-services" },
  { label: "Why Us", href: "/why-us" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerExploreLinks = [
  { label: "Home", href: "/" },
  { label: "Sectors and Services", href: "/sectors-and-services" },
  { label: "Why Us", href: "/why-us" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Contact", href: "/contact" },
] as const;

export const socialLinks = [
  { label: "LinkedIn", href: siteConfig.linkedin },
] as const;

export function absoluteUrl(path: string) {
  return `${siteConfig.url.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The bundled hero images share these dimensions for social previews. */
export function socialImage(path = "/images/hero-lab.jpg") {
  return {
    url: absoluteUrl(path),
    width: 1376,
    height: 768,
    alt: "Illustrative image of life sciences professionals",
  };
}
