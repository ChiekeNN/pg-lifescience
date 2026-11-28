import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectorCard } from "@/components/cards/SectorCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ProcessStep } from "@/components/cards/ProcessStep";
import { AvailableConsultantForm as ConsultantForm } from "@/components/forms/AvailableConsultantForm";
import { PageHero } from "@/components/sections/PageHero";
import { StatBand } from "@/components/sections/StatBand";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { CTASection } from "@/components/sections/CTASection";
import {
  processSteps,
  sectorColumns,
  sectorsContent,
  serviceModels,
} from "@/content/sectors";
import { homeStats } from "@/content/stats";
import { getPublishedTestimonials } from "@/lib/content-db";
import { siteConfig, socialImage } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sectors and Services",
  description:
    "Life science research, pharmaceutical services and biotechnology recruitment. Tailored executive search for leadership roles and long-term talent needs.",
  alternates: { canonical: "/sectors-and-services" },
  openGraph: {
    title: `Sectors and Services | ${siteConfig.name}`,
    description:
      "Expert life science recruitment across research, pharma services and biotechnology.",
    url: "/sectors-and-services",
    images: [socialImage("/images/sectors-lab.jpg")],
  },
};

export default async function SectorsAndServicesPage() {
  const testimonials = await getPublishedTestimonials();

  return (
    <>
      <PageHero
        eyebrow={sectorsContent.hero.eyebrow}
        heading={sectorsContent.hero.headline}
        animatedLine={sectorsContent.hero.animatedLine}
        body={sectorsContent.hero.subtext}
        image={sectorsContent.hero.image}
        primaryLabel="Speak to a Consultant"
        primaryHref="/contact"
        secondaryLabel="See our sectors"
        secondaryHref="#sectors-we-serve"
      />

      {/* The market */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={sectorsContent.market.eyebrow}
              title={sectorsContent.market.heading}
              body={sectorsContent.market.body}
            />
          </div>
          <div>
            <Reveal>
              <figure className="rounded-[2rem] bg-ink-900 p-9 text-white shadow-[0_30px_70px_-42px_rgba(10,37,64,0.9)]">
                <p className="font-display text-[clamp(2.6rem,6vw,3.6rem)] leading-none text-accent-300">
                  83%
                </p>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-white/80">
                  of life science companies face challenges in finding skilled talent.
                </p>
                <p className="mt-6 border-t border-white/12 pt-4 text-[0.8rem] uppercase tracking-[0.18em] text-white/40">
                  {sectorsContent.market.highlightSource}
                </p>
              </figure>
            </Reveal>

            <ul className="mt-8 space-y-6">
              {sectorsContent.market.points.map((point, index) => (
                <Reveal key={point.title} delay={0.08 * index}>
                  <li className="border-l-2 border-accent-500/60 pl-6">
                    <h3 className="font-display text-[1.3rem] text-ink-900">{point.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-graphite-600">
                      {point.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors-we-serve" className="bg-white py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={sectorsContent.sectors.eyebrow}
            title={sectorsContent.sectors.heading}
            body={sectorsContent.sectors.body}
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {sectorColumns.map((sector) => (
              <SectorCard key={sector.slug} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-950 py-20 md:py-24">
        <div className="container-pg">
          <SectionHeading
            tone="light"
            eyebrow="Track record"
            title="Search performance, measured again and again"
            body="The same four numbers appear on every page of this site because they are the ones we hold ourselves to."
          />
          <div className="mt-14">
            <StatBand keys={homeStats} tone="light" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={sectorsContent.services.eyebrow}
            title={sectorsContent.services.heading}
            body={sectorsContent.services.body}
          />
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {serviceModels.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={sectorsContent.process.eyebrow}
            title={sectorsContent.process.heading}
            body={sectorsContent.process.body}
          />
          <ol className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {processSteps.map((step, index) => (
              <li key={step.number} className="relative">
                <ProcessStep step={step} index={index} total={processSteps.length} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Speak to a consultant */}
      <section className="bg-sand-100 py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Speak to a consultant"
              title="Tell us what you need to hire"
              body="Share the brief and we will map the talent available, the realistic timeline and the approach we would recommend."
            />
            <Reveal delay={0.2}>
              <div className="mt-10 space-y-4 border-t border-sand-300 pt-8">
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
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ConsultantForm variant="default" tone="light" submitLabel="Send enquiry" />
          </Reveal>
        </div>
      </section>

      {/* Candidate block */}
      <section className="relative overflow-hidden bg-ink-900 py-20 md:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative container-pg grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              tone="light"
              eyebrow={sectorsContent.candidate.eyebrow}
              title={sectorsContent.candidate.heading}
              body={sectorsContent.candidate.body}
            />
            <ul className="mt-9 space-y-4">
              {sectorsContent.candidate.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.97rem] text-white/75">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <ActionLink href="/contact" variant="accent" className="mt-10">
              {sectorsContent.candidate.ctaLabel}
            </ActionLink>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] border border-white/12 bg-white/5 p-9">
              <p className="font-display text-[1.6rem] leading-snug text-white">
                “We take time to understand your skills, aspirations and values, then introduce
                you to roles that genuinely fit.”
              </p>
              <p className="mt-6 text-[0.85rem] uppercase tracking-[0.18em] text-accent-300">
                The PG Life Sciences candidate team
              </p>
              <Link
                href="/why-us"
                className="group mt-8 inline-flex items-center gap-2 text-[0.88rem] font-semibold text-white transition-colors duration-300 hover:text-accent-300"
              >
                Why PG Life Sciences
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow="In Our Partners Words"
            title="Trusted by the leaders we place"
            align="center"
          />
          <div className="mx-auto mt-12 max-w-4xl">
            <TestimonialCarousel testimonials={testimonials} tone="dark" />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Start here"
        heading="Tell us about the roles you need to fill"
        body="We will come back with a considered view of the talent available, the market and the timeframes."
        primaryLabel="Speak to a Consultant"
        primaryHref="/contact"
        secondaryLabel="Read our success stories"
        secondaryHref="/success-stories"
      />
    </>
  );
}
