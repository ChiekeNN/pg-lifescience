import type { ComponentProps } from "react";
import { ConsultantForm } from "@/components/forms/ConsultantForm";
import { isDatabaseConfigured } from "@/db";
import { siteConfig } from "@/lib/siteConfig";

/** Avoid collecting personal information when there is nowhere to save it. */
export function AvailableConsultantForm(props: ComponentProps<typeof ConsultantForm>) {
  if (!isDatabaseConfigured()) {
    const dark = props.tone !== "light";
    return (
      <div
        role="status"
        className={`rounded-3xl border p-7 md:p-9 ${
          dark ? "border-white/12 bg-white/5 text-white" : "border-sand-200 bg-white text-ink-900"
        }`}
      >
        <h3 className="font-display text-[1.7rem] leading-tight">Online enquiries are temporarily unavailable</h3>
        <p className={`mt-4 text-[0.95rem] leading-relaxed ${dark ? "text-white/70" : "text-graphite-600"}`}>
          Please email{" "}
          <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
          or call <a className="underline" href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>.
        </p>
      </div>
    );
  }

  return <ConsultantForm {...props} />;
}
