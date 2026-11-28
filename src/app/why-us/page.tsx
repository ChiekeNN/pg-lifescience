import type { Metadata } from "next";
import { Check, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { TeamCard } from "@/components/cards/TeamCard";
import { PageHero } from "@/components/sections/PageHero";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { CTASection } from "@/components/sections/CTASection";
import { teamMembers, whyUsContent } from "@/content/whyUs";
import { getPublishedTestimonials } from "@/lib/content-db";
import { siteConfig, socialImage } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Why Us",
  description:
    "Personalised service, a global network and unrivalled industry insight. Meet the PG Life Sciences team and learn why life science organisations trust us.",
  alternates: { canonical: "/why-us" },
  openGraph: {
    title: `Why Us | ${siteConfig.name}`,
    description:
      "Personalised service, a global network and unrivalled industry insight into life science recruitment.",
    url: "/why-us",
    images: [socialImage("/images/why-us-lab.jpg")],
  },
};

export default async function WhyUsPage() {
  const testimonials = (await getPublishedTestimonials()).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={whyUsContent.hero.eyebrow}
        heading={whyUsContent.hero.heading}
        animatedLine={whyUsContent.hero.animatedLine}
        body={whyUsContent.hero.body}
        image={whyUsContent.hero.image}
        primaryLabel="Speak to a Consultant"
        primaryHref="/contact"
        secondaryLabel="See success stories"
        secondaryHref="/success-stories"
      />

      {/* Lean team */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our difference"
              title={whyUsContent.leanTeam.heading}
              body={whyUsContent.leanTeam.body}
            />
          </div>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {whyUsContent.leanTeam.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-sand-200 bg-white px-6 py-5 text-[0.97rem] text-graphite-700 shadow-[0_1px_0_rgba(10,37,64,0.04)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Trusted partner */}
      <section className="relative overflow-hidden bg-ink-950 py-20 md:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-accent-600/15 blur-3xl"
        />
        <div className="relative container-pg grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            tone="light"
            eyebrow={whyUsContent.trustedPartner.eyebrow}
            title={whyUsContent.trustedPartner.heading}
            body={whyUsContent.trustedPartner.body}
          />
          <ul className="space-y-5">
            {whyUsContent.trustedPartner.points.map((point, index) => (
              <Reveal key={point} delay={0.08 * index}>
                <li className="flex gap-4 border-b border-white/10 pb-5 text-[1rem] leading-relaxed text-white/75">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                  />
                  {point}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow="The team"
            title="Senior consultants, not hand-offs"
            body="AI-generated illustrative portraits and placeholder bios — replace with approved team photos and profiles."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.name} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Mission band */}
      <section className="bg-accent-600 py-16 md:py-20">
        <div className="container-narrow text-center">
          <Reveal>
            <p className="font-display text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.3] text-white">
              {whyUsContent.mission.heading}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-relaxed text-white/80">
              {whyUsContent.mission.body}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Global reach */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={whyUsContent.globalReach.eyebrow}
              title={whyUsContent.globalReach.heading}
              body={whyUsContent.globalReach.body}
            />
            <div className="mt-9 flex flex-wrap gap-8">
              {whyUsContent.globalReach.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[2.4rem] leading-none text-ink-900">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[0.82rem] uppercase tracking-[0.18em] text-graphite-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <ActionLink href="/success-stories" variant="ghost" className="mt-10">
              See placements across the globe
            </ActionLink>
          </div>

          <Reveal delay={0.1}>
            <figure className="relative overflow-hidden rounded-[2rem] border border-sand-200 bg-ink-950 p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/world-map.jpg"
                alt="Illustrated world map"
                loading="lazy"
                className="w-full opacity-70 mix-blend-screen"
              />
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5 text-[0.9rem] text-white/70">
                <Globe2 className="h-4 w-4 text-accent-400" aria-hidden="true" />
                Placements in over 25 countries across four continents.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Career growth */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <figure className="overflow-hidden rounded-[2rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team-2.jpg"
                alt="Illustrative portrait of a life sciences professional"
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <figcaption className="bg-sand-100 px-5 py-2 text-xs font-medium text-graphite-600">
                AI-generated illustrative portrait
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow={whyUsContent.career.eyebrow}
              title={whyUsContent.career.heading}
              body={whyUsContent.career.body}
            />
            <ul className="mt-8 space-y-4">
              {whyUsContent.career.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.97rem] text-graphite-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <ActionLink href="/contact" variant="primary" className="mt-10">
              {whyUsContent.career.ctaLabel}
            </ActionLink>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sand-100 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow="In Our Partners Words"
            title="What five partners told us"
            align="center"
          />
          <div className="mx-auto mt-12 max-w-4xl">
            <TestimonialCarousel testimonials={testimonials} tone="light" />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Contact us"
        heading={whyUsContent.cta.heading}
        body={whyUsContent.cta.body}
        primaryLabel={whyUsContent.cta.primaryLabel}
        primaryHref={whyUsContent.cta.primaryHref}
        secondaryLabel={whyUsContent.cta.secondaryLabel}
        secondaryHref={whyUsContent.cta.secondaryHref}
      />
    </>
  );
}
