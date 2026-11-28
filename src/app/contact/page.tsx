import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AvailableConsultantForm as ConsultantForm } from "@/components/forms/AvailableConsultantForm";
import { LinkedInIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { contactContent } from "@/content/contact";
import { siteConfig, socialImage } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak to a consultant at PG Life Sciences. Call (202) 677-7268, email info@pglifesciences.com or visit our Washington, DC office.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description:
      "Speak to a consultant about your life science leadership or specialist hiring needs.",
    url: "/contact",
    images: [socialImage()],
  },
};

const icons = [Phone, Mail, MapPin];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactContent.hero.eyebrow}
        heading={contactContent.hero.heading}
        body={contactContent.hero.body}
        align="center"
        showScrollCue
      />

      {/* Form + details */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-pg grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20">
          <Reveal>
            <ConsultantForm
              variant="contact"
              tone="light"
              heading={contactContent.form.heading}
              body={contactContent.form.body}
              submitLabel="Send enquiry"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Contact details"
              title="Three ways to reach us"
              body="Every message is read by a partner in the business. If your question is urgent, call the office directly."
            />

            <ul className="mt-10 space-y-5">
              {contactContent.cards.map((card, index) => {
                const Icon = icons[index];
                return (
                  <Reveal key={card.label} delay={0.08 * index}>
                    <li>
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-start gap-4 rounded-2xl border border-sand-200 bg-white p-6 transition-all duration-300 hover:border-accent-300 hover:shadow-[0_22px_50px_-34px_rgba(10,37,64,0.5)]"
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink-900 text-accent-300 transition-colors duration-300 group-hover:bg-accent-600 group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-graphite-500">
                            {card.label}
                          </span>
                          <span className="mt-2 block font-display text-[1.25rem] leading-tight text-ink-900">
                            {card.value}
                          </span>
                          <span className="mt-1 block text-[0.85rem] text-graphite-500">
                            {card.note}
                          </span>
                        </span>
                      </a>
                    </li>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-sand-200 bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-100 text-accent-700">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-graphite-500">
                    LinkedIn
                  </p>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[0.95rem] font-medium text-ink-900 underline decoration-accent-500/50 underline-offset-4 transition-colors duration-300 hover:text-accent-700"
                  >
                    Follow PG Life Sciences
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="mt-8 flex items-center gap-3 text-[0.9rem] text-graphite-500">
                <Clock className="h-4 w-4 text-accent-600" aria-hidden="true" />
                Monday to Friday, 9:00–18:00 ET
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="container-pg">
          <div className="overflow-hidden rounded-[2rem] border border-sand-200 shadow-[0_26px_60px_-40px_rgba(10,37,64,0.6)]">
            <iframe
              title="Map showing the PG Life Sciences office in Washington, DC"
              src={siteConfig.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0"
            />
          </div>
          <p className="mt-4 text-[0.85rem] text-graphite-500">
            {siteConfig.address.full} —{" "}
            <a
              href={siteConfig.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent-500/50 underline-offset-4 hover:text-accent-700"
            >
              Open in maps
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
