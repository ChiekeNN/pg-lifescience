import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectorCard } from "@/components/cards/SectorCard";
import { AvailableConsultantForm as ConsultantForm } from "@/components/forms/AvailableConsultantForm";
import { StatBand } from "@/components/sections/StatBand";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { CTASection } from "@/components/sections/CTASection";
import { homeContent } from "@/content/home";
import { homeStats } from "@/content/stats";
import { sectorColumns } from "@/content/sectors";
import { getPublishedTestimonials } from "@/lib/content-db";
import { siteConfig, socialImage } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description:
    "Executive search consultancy for life science organisations. We connect top talent with life science organisations worldwide, from leadership roles to niche scientific skillsets.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Executive search consultancy for life science organisations. We connect top talent with life science organisations worldwide.",
    url: "/",
    images: [socialImage()],
  },
};

export default async function HomePage() {
  const testimonials = await getPublishedTestimonials();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink-950 pb-24 pt-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={homeContent.hero.image}
          alt="Professionals discussing research in a modern laboratory"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] opacity-60"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/85 to-ink-950/40"
        />
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative container-pg">
          <Reveal>
            <p className="eyebrow-light">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-60" />
              {homeContent.hero.eyebrow}
            </p>
          </Reveal>

          <AnimatedHeadline
            text={homeContent.hero.headline}
            className="mt-7 max-w-4xl font-display text-[clamp(2.8rem,7.2vw,5.4rem)] leading-[1.01] tracking-tight text-white"
          />

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-xl text-[1.1rem] leading-relaxed text-white/70">
              {homeContent.hero.subtext}
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ActionLink href="/contact" variant="accent">
                Speak to a Consultant
              </ActionLink>
              <ActionLink href="/sectors-and-services" variant="light">
                Explore our services
              </ActionLink>
            </div>
          </Reveal>

          <div
            aria-hidden="true"
            className="mt-20 hidden items-center gap-3 text-[0.7rem] uppercase tracking-[0.25em] text-white/40 lg:flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
              <ArrowDown className="h-4 w-4" />
            </span>
            Scroll to explore
          </div>
        </div>
      </section>

      {/* Statement band */}
      <section className="relative overflow-hidden bg-sand-100 py-16 md:py-20">
        <div className="container-pg">
          <Reveal>
            <p className="mx-auto max-w-4xl text-center font-display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.35] text-ink-900">
              {homeContent.statement}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-sand-50 py-20 md:py-24">
        <div className="container-pg">
          <SectionHeading
            eyebrow="Proven by numbers"
            title="Search performance you can measure"
            body="Every assignment is measured on the only metrics that matter: the quality of the shortlist, the speed to fill and the longevity of the hire."
          />
          <div className="mt-14">
            <StatBand keys={homeStats} />
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={homeContent.whoWeAre.heading}
              title="Specialist search for science-led organisations"
              body={homeContent.whoWeAre.body}
            />
            <Reveal delay={0.15}>
              <Link
                href="/why-us"
                className="group mt-8 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-accent-700 transition-colors duration-300 hover:text-accent-600"
              >
                Why PG Life Sciences
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <figure className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-40px_rgba(10,37,64,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homeContent.whoWeAre.image}
                  alt="A scientific researcher in conversation with a business professional"
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 hidden h-28 w-28 rounded-2xl border border-accent-500/30 bg-sand-50 sm:block"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Partners with a passion for science */}
      <section className="relative overflow-hidden bg-ink-950 py-20 md:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative container-pg grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <figure className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homeContent.partners.image}
                  alt="Scientists collaborating in a laboratory"
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover"
                />
              </div>
            </figure>
          </Reveal>

          <div>
            <SectionHeading
              tone="light"
              eyebrow={homeContent.partners.eyebrow}
              title={homeContent.partners.heading}
              body={homeContent.partners.body}
            />
            <ul className="mt-9 space-y-4">
              {homeContent.partners.bullets.map((bullet, index) => (
                <Reveal key={bullet} delay={0.1 + index * 0.08}>
                  <li className="flex items-start gap-4 border-b border-white/10 pb-4 text-[0.98rem] text-white/75">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                    />
                    {bullet}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow="Sectors we serve"
            title="Deep sector knowledge, applied where it counts"
            body={homeContent.sectorsIntro}
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {sectorColumns.map((sector) => (
              <SectorCard key={sector.slug} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow="In Our Partners Words"
            title="Trusted by the leaders we place"
            body="Placeholder quotes — approved partner wording will replace these before launch."
            align="center"
          />
          <div className="mx-auto mt-12 max-w-4xl">
            <TestimonialCarousel testimonials={testimonials} tone="dark" />
          </div>
        </div>
      </section>

      {/* Speak to a consultant */}
      <section className="relative overflow-hidden bg-sand-100 py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Speak to a consultant"
              title="Start a conversation with our team"
              body="Tell us about the role, the team or the move you are considering. Every enquiry is read by a partner, and we will come back to you with a clear view of the market."
            />
            <Reveal delay={0.2}>
              <div className="mt-10 space-y-5 border-t border-sand-300 pt-8">
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="block font-display text-[1.6rem] text-ink-900 transition-colors duration-300 hover:text-accent-700"
                >
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-[1rem] text-graphite-600 transition-colors duration-300 hover:text-accent-700"
                >
                  {siteConfig.email}
                </a>
                <p className="text-[0.95rem] leading-relaxed text-graphite-500">
                  {siteConfig.address.full}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ConsultantForm variant="default" tone="light" submitLabel="Send enquiry" />
          </Reveal>
        </div>
      </section>

      <CTASection
        heading={homeContent.cta.heading}
        body={homeContent.cta.body}
        primaryLabel={homeContent.cta.primaryLabel}
        primaryHref={homeContent.cta.primaryHref}
        secondaryLabel={homeContent.cta.secondaryLabel}
        secondaryHref={homeContent.cta.secondaryHref}
      />
    </>
  );
}
