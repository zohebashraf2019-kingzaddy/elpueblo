import { holidays, timeZone, weekly } from "@/data/hours";
import { promotions } from "@/data/promotions";
import type { Dict, Lang } from "./i18n";

/** Current date and time in Reno */
export function renoNow(d = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(d).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
const dayHours = (date: string) => (date in holidays ? holidays[date] : weekly[new Date(`${date}T12:00:00Z`).getUTCDay()]);

export function clock(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
export const hoursRange = () => { const d = weekly[1]!; return `${clock(d.open)}–${clock(d.close)}`; };

export function openStatus(c: Dict["common"], now = renoNow()) {
  const today = dayHours(now.date);
  if (today && now.time >= today.open && now.time < today.close) return { open: true, text: c.openNow.replace("{t}", clock(today.close)) };
  if (today && now.time < today.open) return { open: false, text: c.opensAt.replace("{t}", clock(today.open)) };
  const t = new Date(`${now.date}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + 1);
  const next = dayHours(t.toISOString().slice(0, 10));
  return { open: false, text: next ? c.opensTomorrow.replace("{t}", clock(next.open)) : c.closed };
}

export const activePromotion = () => { const { date } = renoNow(); return promotions.find((p) => p.enabled && p.start <= date && date <= p.end); };

export function inSeason(s: { from: string; to: string }) {
  const md = renoNow().date.slice(5);
  return s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to;
}
export type { Lang };
