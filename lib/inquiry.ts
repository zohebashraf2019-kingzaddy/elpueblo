import { z } from "zod";
import { renoNow } from "./dates";

export const occasions = ["birthday", "wedding", "quince", "anniversary", "baby", "other"] as const;
export const photoTypes = ["image/jpeg", "image/png", "image/webp"];
export const maxPhoto = 4 * 1024 * 1024;

const opt = (n: number) => z.string().trim().max(n, "long").default("");
/** Error messages are keys into form.err in the translation files. */
export const inquirySchema = z.object({
  name: z.string().trim().min(1, "required").max(100, "long"),
  phone: z.string().trim().min(1, "required").max(30, "long").refine((v) => v.replace(/\D/g, "").length >= 10, "phone"),
  email: z.union([z.literal(""), z.email("email").max(200, "long")]).default(""),
  language: z.enum(["en", "es"]),
  occasion: z.enum(occasions, "required"),
  date: z.string().min(1, "required").refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= renoNow().date, "date"),
  guests: z.string().trim().refine((v) => v === "" || (/^\d+$/.test(v) && +v >= 1 && +v <= 2000), "guests").default(""),
  flavor: opt(200), design: opt(1500), budget: opt(100), notes: opt(1500),
});
export type Inquiry = z.infer<typeof inquirySchema>;

export function errorsOf(e: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of e.issues) out[String(i.path[0])] ??= i.message;
  return out;
}
