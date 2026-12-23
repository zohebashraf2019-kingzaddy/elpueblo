import { NextResponse } from "next/server";
import { errorsOf, inquirySchema, maxPhoto, photoTypes } from "@/lib/inquiry";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // best effort, per server instance
const fail = (error: string, status: number, fields?: Record<string, string>) => NextResponse.json({ ok: false, error, fields }, { status });

function realImage(b: Buffer) {
  return (b[0] === 0xff && b[1] === 0xd8) || b.subarray(0, 4).toString("hex") === "89504e47" || (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP");
}

export async function POST(req: Request) {
  const { RESEND_API_KEY: key, INQUIRY_TO_EMAIL: to, INQUIRY_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return fail("not_configured", 503);

  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) return fail("server", 403);
  if (Number(req.headers.get("content-length") ?? 0) > maxPhoto + 100_000) return fail("photo", 413);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return fail("rate", 429);
  hits.set(ip, [...recent, now]);

  let form: FormData;
  try { form = await req.formData(); } catch { return fail("server", 400); }

  // Spam traps: a hidden field people never see, and forms finished in under 3 seconds.
  const elapsed = Number(form.get("elapsed"));
  if (form.get("website") || !(elapsed >= 3000)) return fail("server", 400);

  const text = Object.fromEntries([...form].filter(([, v]) => typeof v === "string"));
  const parsed = inquirySchema.safeParse(text);
  if (!parsed.success) return fail("fields", 422, errorsOf(parsed.error));
  const d = parsed.data;

  const attachments: { filename: string; content: string }[] = [];
  const photo = form.get("photo");
  if (photo instanceof File && photo.size > 0) {
    const buf = Buffer.from(await photo.arrayBuffer());
    if (photo.size > maxPhoto || !photoTypes.includes(photo.type) || !realImage(buf)) return fail("fields", 422, { photo: "photo" });
    attachments.push({ filename: `inspiration.${photo.type.split("/")[1].replace("jpeg", "jpg")}`, content: buf.toString("base64") });
  }

  const lines = [
    ["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Preferred language", d.language === "es" ? "Español" : "English"],
    ["Celebration", d.occasion], ["Pickup date requested", d.date], ["Guests", d.guests], ["Flavor", d.flavor],
    ["Design", d.design], ["Budget", d.budget], ["Notes", d.notes],
  ].map(([k, v]) => `${k}: ${v || "-"}`);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: to.split(",").map((s) => s.trim()), reply_to: d.email || undefined,
        subject: `Cake inquiry: ${d.name.replace(/[\r\n]+/g, " ")} for ${d.date}`,
        text: `${lines.join("\n")}\n\nThis is an inquiry, not a confirmed order. Contact the customer to confirm availability, price and pickup.`,
        attachments,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) { console.error("Inquiry email failed with status", res.status); return fail("server", 502); }
  } catch { console.error("Inquiry email request failed"); return fail("server", 502); }
  return NextResponse.json({ ok: true });
}
