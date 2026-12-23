import type { MetadataRoute } from "next";
import { langs } from "@/lib/i18n";
import { pages } from "@/lib/seo";
import { siteUrl } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const at = (l: string, p: string) => `${siteUrl}/${l}${p ? `/${p}` : ""}`;
  return pages.flatMap((p) => langs.map((l) => ({ url: at(l, p), alternates: { languages: { en: at("en", p), es: at("es", p) } } })));
}
