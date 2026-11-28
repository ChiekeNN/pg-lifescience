"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, FileText, Send, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Turnstile } from "@/components/forms/Turnstile";
import { siteConfig } from "@/lib/siteConfig";
import { MAX_CV_BYTES, MAX_CV_SIZE_MB } from "@/lib/validation";

const emailField = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .refine(
    (value) => z.email().safeParse(value).success,
    "Please enter a valid email address.",
  );

const baseSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name."),
  email: emailField,
  phone: z.string().trim().max(40, "That phone number looks too long.").optional(),
  company: z.string().trim().max(160, "That company name looks too long.").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters).")
    .max(5000, "Please keep your message under 5000 characters."),
});

const contactSchema = baseSchema.extend({
  role: z.enum(["employer", "candidate"], {
    error: "Please tell us whether you are an employer or a candidate.",
  }),
  consent: z
    .boolean()
    .refine((value) => value === true, "Please accept the privacy policy to continue."),
});

type BaseValues = z.infer<typeof baseSchema>;
type FormValues = BaseValues & {
  role?: "employer" | "candidate";
  consent?: boolean;
};

type Props = {
  variant?: "default" | "contact";
  tone?: "dark" | "light";
  heading?: string;
  body?: string;
  submitLabel?: string;
};

export function ConsultantForm({
  variant = "default",
  tone = "dark",
  heading,
  body,
  submitLabel = "Send enquiry",
}: Props) {
  const isContact = variant === "contact";
  const isDark = tone === "dark";
  const schema = isContact ? contactSchema : baseSchema;

  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema as never) as never,
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      role: isContact ? "employer" : undefined,
      consent: false,
    },
  });

  const [roleValue, setRoleValue] = useState<"employer" | "candidate">("employer");
  const selectedRole = roleValue;
  const roleField = register("role");
  const handleToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
  }, []);

  const inputClass = `w-full rounded-xl border bg-transparent px-4 py-3 text-[0.95rem] outline-none transition-colors duration-300 placeholder:text-current/40 focus:border-accent-500 ${
    isDark
      ? "border-white/15 text-white focus:bg-white/5"
      : "border-sand-300 bg-white text-ink-900 focus:border-accent-500"
  }`;

  const labelClass = `mb-2 block text-[0.78rem] font-semibold uppercase tracking-[0.14em] ${
    isDark ? "text-white/60" : "text-graphite-600"
  }`;

  const errorClass = "mt-1.5 text-[0.8rem] text-red-400";

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    setFileError(null);
    if (!selected) {
      setFile(null);
      return;
    }
    const extension = selected.name.split(".").pop()?.toLowerCase();
    if (!extension || !["pdf", "doc", "docx"].includes(extension)) {
      setFileError("Please upload a PDF, DOC or DOCX file.");
      setFile(null);
      event.target.value = "";
      return;
    }
    if (selected.size > MAX_CV_BYTES) {
      setFileError(`Your CV must be ${MAX_CV_SIZE_MB} MB or smaller.`);
      setFile(null);
      event.target.value = "";
      return;
    }
    setFile(selected);
  };

  const onSubmit = handleSubmit(async (values) => {
    setStatus("submitting");
    setServerError(null);

    try {
      const payload = new FormData();
      payload.append("name", values.name);
      payload.append("email", values.email);
      payload.append("phone", values.phone ?? "");
      payload.append("company", values.company ?? "");
      payload.append("message", values.message);
      if (isContact && values.role) payload.append("role", values.role);
      if (isContact && values.consent) payload.append("consent", "true");
      if (turnstileToken) payload.append("turnstileToken", turnstileToken);
      if (file) payload.append("cv", file);

      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setServerError(result.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      reset();
      setFile(null);
    } catch {
      setStatus("error");
      setServerError(
        "We could not reach our servers. Please try again, or email us directly.",
      );
    }
  });

  if (status === "success") {
    return (
      <div
        className={`rounded-3xl border p-9 text-center ${
          isDark ? "border-accent-500/30 bg-white/5" : "border-accent-300 bg-white"
        }`}
        role="status"
        aria-live="polite"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-600 text-white">
          <CircleCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3
          className={`mt-6 font-display text-[1.6rem] ${isDark ? "text-white" : "text-ink-900"}`}
        >
          Thank you — your enquiry has landed.
        </h3>
        <p
          className={`mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed ${
            isDark ? "text-white/70" : "text-graphite-600"
          }`}
        >
          A partner from our team will review your message and come back to you shortly.
          {file ? " Your CV is attached to our review." : ""} Need us sooner? Call{" "}
          <a href={`tel:${siteConfig.phoneHref}`} className="text-accent-400 underline">
            {siteConfig.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={`rounded-3xl border p-7 md:p-9 ${
        isDark ? "border-white/12 bg-white/5" : "border-sand-200 bg-white"
      }`}
    >
      {heading ? (
        <h3
          className={`font-display text-[1.7rem] leading-tight ${isDark ? "text-white" : "text-ink-900"}`}
        >
          {heading}
        </h3>
      ) : null}
      {body ? (
        <p className={`mt-3 text-[0.95rem] leading-relaxed ${isDark ? "text-white/65" : "text-graphite-600"}`}>
          {body}
        </p>
      ) : null}

      <div className={`mt-7 grid gap-5 ${isContact ? "sm:grid-cols-2" : ""}`}>
        <div className={isContact ? "" : "sm:col-span-2"}>
          <label htmlFor="pg-name" className={labelClass}>
            Name <span className="text-accent-500">*</span>
          </label>
          <input
            id="pg-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={errors.name ? "true" : "false"}
            className={inputClass}
            {...register("name")}
          />
          {errors.name ? <p className={errorClass}>{errors.name.message}</p> : null}
        </div>

        <div>
          <label htmlFor="pg-email" className={labelClass}>
            Email <span className="text-accent-500">*</span>
          </label>
          <input
            id="pg-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? "true" : "false"}
            className={inputClass}
            {...register("email")}
          />
          {errors.email ? <p className={errorClass}>{errors.email.message}</p> : null}
        </div>

        <div>
          <label htmlFor="pg-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="pg-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (202) 000-0000"
            aria-invalid={errors.phone ? "true" : "false"}
            className={inputClass}
            {...register("phone")}
          />
          {errors.phone ? <p className={errorClass}>{errors.phone.message}</p> : null}
        </div>

        <div>
          <label htmlFor="pg-company" className={labelClass}>
            Company
          </label>
          <input
            id="pg-company"
            type="text"
            autoComplete="organization"
            placeholder="Organisation"
            aria-invalid={errors.company ? "true" : "false"}
            className={inputClass}
            {...register("company")}
          />
          {errors.company ? <p className={errorClass}>{errors.company.message}</p> : null}
        </div>

        {isContact ? (
          <div>
            <label htmlFor="pg-role" className={labelClass}>
              I am a <span className="text-accent-500">*</span>
            </label>
            <select
              id="pg-role"
              className={inputClass}
              aria-invalid={errors.role ? "true" : "false"}
              {...roleField}
              onChange={(event) => {
                roleField.onChange(event);
                setRoleValue(event.target.value as "employer" | "candidate");
              }}
            >
              <option value="employer" className="text-ink-900">
                Employer
              </option>
              <option value="candidate" className="text-ink-900">
                Candidate
              </option>
            </select>
            {errors.role ? <p className={errorClass}>{errors.role.message}</p> : null}
          </div>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="pg-message" className={labelClass}>
          How can we help? <span className="text-accent-500">*</span>
        </label>
        <textarea
          id="pg-message"
          rows={5}
          placeholder="Tell us about the role, the team or the move you are considering."
          aria-invalid={errors.message ? "true" : "false"}
          className={`${inputClass} resize-y`}
          {...register("message")}
        />
        {errors.message ? <p className={errorClass}>{errors.message.message}</p> : null}
      </div>

      {isContact && selectedRole === "candidate" ? (
        <div className="mt-6 rounded-2xl border border-dashed border-current/20 p-5">
          <label htmlFor="pg-cv" className={labelClass}>
            Upload your CV
          </label>
          <p className={`text-[0.82rem] ${isDark ? "text-white/55" : "text-graphite-500"}`}>
            PDF, DOC or DOCX — maximum {MAX_CV_SIZE_MB} MB.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label
              htmlFor="pg-cv"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-[0.85rem] font-semibold transition-colors duration-300 ${
                isDark
                  ? "border-white/20 text-white hover:border-accent-400"
                  : "border-sand-300 text-ink-900 hover:border-accent-500"
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {file ? "Replace file" : "Choose file"}
            </label>
            <input
              id="pg-cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={onFileChange}
              className="sr-only"
            />
            {file ? (
              <span
                className={`inline-flex items-center gap-2 text-[0.85rem] ${
                  isDark ? "text-white/75" : "text-graphite-600"
                }`}
              >
                {file.name}
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  aria-label="Remove attached CV"
                  className="rounded-full p-1 transition-colors hover:text-accent-400"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </span>
            ) : null}
          </div>
          {fileError ? <p className={errorClass}>{fileError}</p> : null}
        </div>
      ) : null}

      {isContact ? (
        <div className="mt-6">
          <label className="flex items-start gap-3 text-[0.85rem] leading-relaxed">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 rounded border-current/30 accent-accent-500"
              aria-invalid={errors.consent ? "true" : "false"}
              {...register("consent")}
            />
            <span className={isDark ? "text-white/65" : "text-graphite-600"}>
              I consent to PG Life Sciences storing my details and CV so the team can respond
              to my enquiry. We never share your information with third parties.
            </span>
          </label>
          {errors.consent ? <p className={errorClass}>{errors.consent.message}</p> : null}
        </div>
      ) : null}

      <div className="mt-7">
        <Turnstile onToken={handleToken} theme={isDark ? "dark" : "light"} />
      </div>

      {serverError ? (
        <p className={`mt-5 rounded-xl px-4 py-3 text-[0.85rem] ${
          isDark ? "bg-red-500/15 text-red-200" : "bg-red-50 text-red-700"
        }`} role="alert">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent-600 px-7 py-3.5 text-[0.92rem] font-semibold text-white transition-all duration-300 hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : submitLabel}
        {status !== "submitting" ? (
          <Send className="h-4 w-4" aria-hidden="true" />
        ) : null}
      </button>
      <p className={`mt-4 text-center text-[0.78rem] ${isDark ? "text-white/45" : "text-graphite-400"}`}>
        Prefer email?{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="underline decoration-accent-500/50 underline-offset-4 hover:text-accent-400"
        >
          {siteConfig.email}
        </a>
      </p>
    </form>
  );
}
