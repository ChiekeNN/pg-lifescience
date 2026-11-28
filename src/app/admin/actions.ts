"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries, placements, siteStats, testimonials } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-guard";
import { placementSchema, statSchema, testimonialSchema } from "@/lib/validation";

function toBoolean(value: FormDataEntryValue | null) {
  return value === "on" || value === "true" || value === "1";
}

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

export async function savePlacement(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = placementSchema.safeParse({
    id: formData.get("id") || undefined,
    roleTitle: formData.get("roleTitle"),
    sector: formData.get("sector"),
    region: formData.get("region"),
    placedAt: formData.get("placedAt"),
    summary: formData.get("summary") ?? "",
    isLeadership: toBoolean(formData.get("isLeadership")),
    published: toBoolean(formData.get("published")),
  });

  if (!parsed.success) {
    fail("/admin/placements", parsed.error.issues[0]?.message ?? "Please check the form.");
  }

  const data = {
    roleTitle: parsed.data.roleTitle,
    sector: parsed.data.sector,
    region: parsed.data.region,
    placedAt: parsed.data.placedAt,
    summary: parsed.data.summary || null,
    isLeadership: parsed.data.isLeadership ?? false,
    published: parsed.data.published ?? true,
  };

  if (parsed.data.id) {
    await getDb().update(placements).set(data).where(eq(placements.id, parsed.data.id));
  } else {
    await getDb().insert(placements).values(data);
  }

  revalidatePath("/admin/placements");
  revalidatePath("/success-stories");
  redirect("/admin/placements?saved=1");
}

export async function deletePlacement(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) fail("/admin/placements", "Missing placement id.");

  await getDb().delete(placements).where(eq(placements.id, id));
  revalidatePath("/admin/placements");
  revalidatePath("/success-stories");
  redirect("/admin/placements?saved=1");
}

export async function saveTestimonial(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = testimonialSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    title: formData.get("title"),
    company: formData.get("company"),
    quote: formData.get("quote"),
    sortOrder: formData.get("sortOrder") ?? 0,
    published: toBoolean(formData.get("published")),
  });

  if (!parsed.success) {
    fail("/admin/testimonials", parsed.error.issues[0]?.message ?? "Please check the form.");
  }

  const data = {
    name: parsed.data.name,
    title: parsed.data.title,
    company: parsed.data.company,
    quote: parsed.data.quote,
    sortOrder: parsed.data.sortOrder ?? 0,
    published: parsed.data.published ?? true,
    updatedAt: new Date(),
  };

  if (parsed.data.id) {
    await getDb().update(testimonials).set(data).where(eq(testimonials.id, parsed.data.id));
  } else {
    await getDb().insert(testimonials).values(data);
  }

  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  revalidatePath("/why-us");
  revalidatePath("/sectors-and-services");
  redirect("/admin/testimonials?saved=1");
}

export async function deleteTestimonial(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) fail("/admin/testimonials", "Missing testimonial id.");

  await getDb().delete(testimonials).where(eq(testimonials.id, id));
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  redirect("/admin/testimonials?saved=1");
}

export async function saveStat(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = statSchema.safeParse({
    key: formData.get("key"),
    label: formData.get("label"),
    value: formData.get("value"),
    suffix: formData.get("suffix") ?? "",
    prefix: formData.get("prefix") ?? "",
    description: formData.get("description") ?? "",
  });

  if (!parsed.success) {
    fail("/admin/stats", parsed.error.issues[0]?.message ?? "Please check the form.");
  }

  const { key, ...rest } = parsed.data;

  await getDb()
    .insert(siteStats)
    .values({ key, ...rest, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: siteStats.key,
      set: { ...rest, updatedAt: new Date() },
    });

  revalidatePath("/admin/stats");
  revalidatePath("/");
  revalidatePath("/sectors-and-services");
  revalidatePath("/success-stories");
  redirect("/admin/stats?saved=1");
}

export async function updateEnquiryStatus(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "new");
  if (!id) fail("/admin/enquiries", "Missing enquiry id.");

  await getDb().update(enquiries).set({ status }).where(eq(enquiries.id, id));
  revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries?saved=1");
}

export async function deleteEnquiry(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) fail("/admin/enquiries", "Missing enquiry id.");

  await getDb().delete(enquiries).where(eq(enquiries.id, id));
  revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries?saved=1");
}
