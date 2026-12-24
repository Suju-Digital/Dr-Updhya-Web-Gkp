import { z } from "zod";

export const concerns = [
  "Hair fall",
  "Thinning hair",
  "Early baldness / receding hairline",
  "Hair loss in women",
  "Dandruff",
  "Scalp problem",
  "Hair care & regrowth",
  "Pimples treatment",
  "Vitiligo",
  "Other",
] as const;

export const visitTypes = ["clinic"] as const;

/** Keeps the digits of a phone number, dropping a leading +91, 91 or 0. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .max(20, "Please enter a valid 10-digit mobile number")
    .refine((v) => /^[6-9]\d{9}$/.test(normalizePhone(v)), {
      message: "Please enter a valid 10-digit mobile number",
    }),
  concern: z.enum(concerns, { message: "Please choose a concern" }),
  visitType: z.enum(visitTypes),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(600, "Please keep the note under 600 characters")
    .optional(),
  trap: z.string().max(200).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
