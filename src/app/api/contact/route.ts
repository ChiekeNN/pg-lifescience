import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/db";
import { enquiries } from "@/db/schema";
import { sendEnquiryEmails } from "@/lib/email";
import { CV_ALLOWED_TYPES, MAX_CV_BYTES, MAX_CV_SIZE_MB, enquirySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function verifyTurnstile(token: string | undefined, ip: string | undefined) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, skipped: false };

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ secret, response: token, remoteip: ip }),
      },
    );
    const result = (await response.json()) as { success?: boolean };
    return { ok: result.success === true, skipped: false };
  } catch (error) {
    console.error("[turnstile] verification failed:", error);
    return { ok: false, skipped: false };
  }
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message: "Online enquiries are temporarily unavailable. Please email info@pglifesciences.com or call (202) 677-7268.",
      },
      { status: 503 },
    );
  }
  try {
    const formData = await request.formData();

    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      company: String(formData.get("company") ?? ""),
      message: String(formData.get("message") ?? ""),
      role: String(formData.get("role") ?? "") || undefined,
      consent: formData.get("consent") === "true" || formData.get("consent") === "on",
      turnstileToken: String(formData.get("turnstileToken") ?? "") || undefined,
    };

    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : undefined;
    const turnstile = await verifyTurnstile(parsed.data.turnstileToken, ip);
    if (!turnstile.ok) {
      return NextResponse.json(
        { ok: false, message: "Spam check failed. Please refresh the page and try again." },
        { status: 400 },
      );
    }

    const file = formData.get("cv");
    let cvBuffer: Buffer | null = null;
    let cvName: string | null = null;
    let cvType: string | null = null;
    let cvSize: number | null = null;

    if (file instanceof File && file.size > 0) {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const validExtension = ["pdf", "doc", "docx"].includes(extension);
      const validType = CV_ALLOWED_TYPES.includes(file.type);

      if (!validExtension || (!validType && file.type !== "")) {
        return NextResponse.json(
          { ok: false, message: "Please upload a PDF, DOC or DOCX CV." },
          { status: 400 },
        );
      }
      if (file.size > MAX_CV_BYTES) {
        return NextResponse.json(
          { ok: false, message: `Your CV must be ${MAX_CV_SIZE_MB} MB or smaller.` },
          { status: 400 },
        );
      }

      cvBuffer = Buffer.from(await file.arrayBuffer());
      cvName = file.name.slice(0, 180);
      cvType = file.type || `application/${extension}`;
      cvSize = file.size;
    }

    const [saved] = await getDb()
      .insert(enquiries)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        role: parsed.data.role ?? null,
        message: parsed.data.message,
        consent: parsed.data.consent ?? false,
        cvName,
        cvType,
        cvSize,
        cvData: cvBuffer,
      })
      .returning({ id: enquiries.id });

    const emailResult = await sendEnquiryEmails({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      role: parsed.data.role,
      message: parsed.data.message,
      cvName,
    });

    return NextResponse.json({
      ok: true,
      id: saved?.id ?? null,
      email: emailResult.sent,
      message: emailResult.sent
        ? "Thanks — a consultant will be in touch shortly."
        : "Thanks — your enquiry has been received.",
    });
  } catch (error) {
    console.error("[contact] failed to record enquiry:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not record your enquiry just now. Please email info@pglifesciences.com or call (202) 677-7268.",
      },
      { status: 500 },
    );
  }
}
