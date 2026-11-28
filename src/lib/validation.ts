import { z } from "zod";

// Leave room for multipart fields under Vercel's default request body limit.
export const MAX_CV_SIZE_MB = 4;
export const MAX_CV_BYTES = MAX_CV_SIZE_MB * 1024 * 1024;

export const CV_ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(120, "That name looks a little long."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(40, "That phone number looks a little long.")
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(160, "That company name looks a little long.").optional().or(z.literal("")),
  role: z.enum(["employer", "candidate"]).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters).")
    .max(5000, "Please keep your message under 5000 characters."),
  consent: z.boolean().optional().default(false),
  turnstileToken: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const placementSchema = z.object({
  id: z.coerce.number().int().optional(),
  roleTitle: z.string().trim().min(2, "A role title is required.").max(160),
  sector: z.string().trim().min(2, "A sector is required.").max(120),
  region: z.string().trim().min(2, "A region is required.").max(80),
  placedAt: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the date picker to choose a date."),
  summary: z.string().trim().max(600).optional().or(z.literal("")),
  isLeadership: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
});

export type PlacementInput = z.infer<typeof placementSchema>;

export const testimonialSchema = z.object({
  id: z.coerce.number().int().optional(),
  name: z.string().trim().min(2, "A name is required.").max(120),
  title: z.string().trim().min(2, "A job title is required.").max(120),
  company: z.string().trim().min(2, "A company is required.").max(120),
  quote: z.string().trim().min(10, "The quote needs a little more detail.").max(1200),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  published: z.boolean().optional().default(true),
});

export type TestimonialInput = z.infer<typeof testimonialSchema>;

export const statSchema = z.object({
  key: z.string().trim().min(2).max(80),
  label: z.string().trim().min(2, "A label is required.").max(120),
  value: z.coerce.number().int().min(0).max(10_000_000),
  suffix: z.string().trim().max(12).optional().or(z.literal("")),
  prefix: z.string().trim().max(12).optional().or(z.literal("")),
  description: z.string().trim().max(300).optional().or(z.literal("")),
});

export type StatInput = z.infer<typeof statSchema>;
