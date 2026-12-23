import type { Metadata } from "next";
import { getDict, type Lang } from "./i18n";
import { siteUrl } from "@/data/site";

export const pages = ["", "our-bakery", "menu", "cakes", "food-truck", "gallery", "contact", "privacy"];

export async function pageMeta(params: Promise<{ lang: string }>, page: string): Promise<Metadata> {
  const lang = ((await params).lang === "es" ? "es" : "en") as Lang;
  const [title, description] = getDict(lang).meta[page || "home"];
  const at = (l: Lang) => `${siteUrl}/${l}${page ? `/${page}` : ""}`;
  const image = { url: `${siteUrl}/images/og.jpg`, width: 1200, height: 630, alt: "El Pueblo Bakery" };
  return {
    title, description,
    alternates: { canonical: at(lang), languages: { en: at("en"), es: at("es"), "x-default": at("en") } },
    openGraph: { title, description, url: at(lang), siteName: "El Pueblo Bakery", locale: lang === "es" ? "es_US" : "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
