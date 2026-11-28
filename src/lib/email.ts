import { Resend } from "resend";
import { siteConfig } from "@/lib/siteConfig";

export type EnquiryEmailPayload = {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  role?: string | null;
  message: string;
  cvName?: string | null;
};

export type EmailResult = { sent: boolean; reason?: string };

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

function fromAddress() {
  return (
    process.env.RESEND_FROM_EMAIL ??
    `${siteConfig.name} <enquiries@pglifesciences.com>`
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends the internal notification plus an auto-reply to the enquirer.
 * Missing credentials are reported back instead of throwing, so a form
 * submission never fails because email is not configured yet.
 */
export async function sendEnquiryEmails(payload: EnquiryEmailPayload): Promise<EmailResult> {
  const resend = getResend();
  if (!resend) {
    return { sent: false, reason: "RESEND_API_KEY is not configured — email skipped." };
  }

  const toAddress = process.env.RESEND_TO_EMAIL ?? siteConfig.email;
  const roleLabel =
    payload.role === "candidate"
      ? "Candidate"
      : payload.role === "employer"
        ? "Employer"
        : "Not specified";

  try {
    await resend.emails.send({
      from: fromAddress(),
      to: toAddress,
      replyTo: payload.email,
      subject: `New ${roleLabel.toLowerCase()} enquiry — ${payload.name}`,
      text: [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "—"}`,
        `Company: ${payload.company || "—"}`,
        `I am a: ${roleLabel}`,
        `CV attached: ${payload.cvName || "No"}`,
        "",
        "Message:",
        payload.message,
      ].join("\n"),
      html: `
        <div style="font-family:Georgia,serif;color:#10161d;max-width:640px">
          <h1 style="font-size:22px;margin:0 0 4px">New enquiry from ${escapeHtml(payload.name)}</h1>
          <p style="margin:0 0 20px;color:#5f6b78;font-size:14px">${siteConfig.name} — ${siteConfig.tagline}</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:8px 0;color:#5f6b78;width:120px">Email</td><td style="padding:8px 0">${escapeHtml(payload.email)}</td></tr>
            <tr><td style="padding:8px 0;color:#5f6b78">Phone</td><td style="padding:8px 0">${escapeHtml(payload.phone || "—")}</td></tr>
            <tr><td style="padding:8px 0;color:#5f6b78">Company</td><td style="padding:8px 0">${escapeHtml(payload.company || "—")}</td></tr>
            <tr><td style="padding:8px 0;color:#5f6b78">I am a</td><td style="padding:8px 0">${roleLabel}</td></tr>
            <tr><td style="padding:8px 0;color:#5f6b78">CV</td><td style="padding:8px 0">${escapeHtml(payload.cvName || "Not supplied")}</td></tr>
          </table>
          <h2 style="font-size:16px;margin:24px 0 8px">How can we help?</h2>
          <p style="font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(payload.message)}</p>
        </div>
      `,
    });

    await resend.emails.send({
      from: fromAddress(),
      to: payload.email,
      replyTo: toAddress,
      subject: `Thank you — we have your message (${siteConfig.name})`,
      text: [
        `Hi ${payload.name},`,
        "",
        `Thank you for contacting ${siteConfig.name}. We have received your enquiry and a consultant will be in touch shortly.`,
        "",
        `Your message:`,
        payload.message,
        "",
        `Best regards,`,
        `${siteConfig.name}`,
        `${siteConfig.phone}`,
        `${siteConfig.email}`,
      ].join("\n"),
      html: `
        <div style="font-family:Georgia,serif;color:#10161d;max-width:640px">
          <h1 style="font-size:22px;margin:0 0 16px">Thank you, ${escapeHtml(payload.name)}.</h1>
          <p style="font-size:14px;line-height:1.7;color:#39424e">
            Thank you for contacting ${siteConfig.name}. We have received your enquiry and a consultant will be in touch shortly.
          </p>
          <p style="font-size:14px;line-height:1.7;color:#39424e">
            If your question is time sensitive, call us on <a href="tel:${siteConfig.phoneHref}" style="color:#0c8b86">${siteConfig.phone}</a>.
          </p>
          <p style="font-size:14px;line-height:1.7;color:#39424e">Best regards,<br/>${siteConfig.name}</p>
          <p style="font-size:12px;color:#5f6b78;margin-top:24px">${siteConfig.address.full}</p>
        </div>
      `,
    });

    return { sent: true };
  } catch (error) {
    console.error("[email] failed to send enquiry emails:", error);
    return { sent: false, reason: "Email delivery failed — the enquiry was still saved." };
  }
}
