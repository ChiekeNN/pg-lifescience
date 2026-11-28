import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LinkedInIcon } from "@/components/ui/Icons";
import { footerExploreLinks, siteConfig, socialLinks } from "@/lib/siteConfig";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-sand-100">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative container-pg py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-white/70">
              At PG Life Sciences, we connect top talent with life science organisations
              worldwide. As specialist consultants in life sciences recruitment.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${social.label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors duration-300 hover:border-accent-400 hover:bg-accent-600 hover:text-white"
                >
                  <LinkedInIcon className="h-[1.05rem] w-[1.05rem]" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Explore
            </h2>
            <ul className="mt-6 space-y-3">
              {footerExploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.95rem] text-white/70 transition-colors duration-300 hover:text-accent-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Contact
            </h2>
            <ul className="mt-6 space-y-4 text-[0.95rem] text-white/75">
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="group flex items-start gap-3 transition-colors duration-300 hover:text-accent-300"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-3 transition-colors duration-300 hover:text-accent-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14 opacity-40" aria-hidden="true" />

        <div className="mt-6 flex flex-col gap-3 text-[0.8rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightStart}–{year} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p className="tracking-wide">
            Connecting minds, shaping futures — {siteConfig.address.city},{" "}
            {siteConfig.address.region}.
          </p>
        </div>
      </div>
    </footer>
  );
}
