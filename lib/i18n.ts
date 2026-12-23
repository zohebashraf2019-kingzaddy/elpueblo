import en, { type Dict } from "@/messages/en";
import es from "@/messages/es";

export type Lang = "en" | "es";
export const langs: Lang[] = ["en", "es"];
export const isLang = (v: string): v is Lang => v === "en" || v === "es";
export const getDict = (l: Lang): Dict => (l === "es" ? es : en);
export type { Dict };
