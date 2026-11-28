import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PlacementCard } from "@/components/cards/PlacementCard";
import { PageHero } from "@/components/sections/PageHero";
import { RegionBar } from "@/components/sections/RegionBar";
import { StatBand } from "@/components/sections/StatBand";
import { CTASection } from "@/components/sections/CTASection";
import { successContent } from "@/content/successStories";
import { regions, successStats } from "@/content/stats";
import { getPublishedPlacements, getPublishedTestimonials } from "@/lib/content-db";
import { siteConfig, socialImage } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Real results, real impact: life science leadership and specialist placements made by PG Life Sciences across 25+ countries.",
  alternates: { canonical: "/success-stories" },
  openGraph: {
    title: `Success Stories | ${siteConfig.name}`,
    description:
      "Case studies, placements and testimonials from life science organisations we have hired for.",
    url: "/success-stories",
    images: [socialImage("/images/success-hero.jpg")],
  },
};

export default async function SuccessStoriesPage() {
  const [testimonials, placements] = await Promise.all([
    getPublishedTestimonials(),
    getPublishedPlacements(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={successContent.hero.eyebrow}
        heading={successContent.hero.heading}
        body={successContent.hero.body}
        image={successContent.hero.image}
        primaryLabel="Speak to a Consultant"
        primaryHref="/contact"
        secondaryLabel="Why PG Life Sciences"
        secondaryHref="/why-us"
      />

      {/* Testimonials grid */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={successContent.testimonials.eyebrow}
            title={successContent.testimonials.heading}
            body={successContent.testimonials.body}
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={(index % 3) * 0.08}>
                <figure className="flex h-full flex-col rounded-3xl border border-sand-200 bg-white p-8 shadow-[0_1px_0_rgba(10,37,64,0.04)]">
                  <Quote className="h-8 w-8 text-accent-500/50" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 font-display text-[1.08rem] leading-[1.6] text-ink-900">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-7 border-t border-sand-200 pt-5">
                    <p className="font-display text-[1.05rem] text-ink-900">{testimonial.name}</p>
                    <p className="mt-1 text-[0.85rem] text-graphite-500">
                      {testimonial.title}, {testimonial.company}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Placements */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={successContent.placements.eyebrow}
            title={successContent.placements.heading}
            body={successContent.placements.body}
          />
          <p className="mt-5 text-[0.9rem] italic text-graphite-500">{successContent.placements.note}</p>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {placements.map((placement, index) => (
              <PlacementCard key={placement.id} placement={placement} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Proven success */}
      <section className="bg-ink-950 py-20 md:py-24">
        <div className="container-pg">
          <SectionHeading
            tone="light"
            eyebrow={successContent.proof.eyebrow}
            title={successContent.proof.heading}
          />
          <div className="mt-14">
            <StatBand keys={successStats} tone="light" columns={3} />
          </div>
        </div>
      </section>

      {/* Globe */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg">
          <SectionHeading
            eyebrow={successContent.globe.eyebrow}
            title={successContent.globe.heading}
            body={successContent.globe.body}
          />
          <div className="mt-14">
            <RegionBar regions={regions} />
          </div>
          <Reveal>
            <p className="mt-10 font-display text-[clamp(1.3rem,2.6vw,1.9rem)] text-ink-900">
              {successContent.globe.callout}
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Your story next"
        heading={successContent.cta.heading}
        body={successContent.cta.body}
        primaryLabel={successContent.cta.primaryLabel}
        primaryHref={successContent.cta.primaryHref}
        secondaryLabel={successContent.cta.secondaryLabel}
        secondaryHref={successContent.cta.secondaryHref}
      />
    </>
  );
}
