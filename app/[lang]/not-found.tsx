"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict } from "@/lib/i18n";

export default function NotFound() {
  const lang = usePathname().startsWith("/es") ? "es" : "en";
  const d = getDict(lang), t = d.notFound;
  return (
    <section className="wrap section text-center">
      <h1>{t.title}</h1><p className="mt-4 text-lg">{t.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href={`/${lang}`} className="btn btn-red">{t.home}</Link><Link href={`/${lang}/menu`} className="btn btn-line text-green">{d.hero.menu}</Link></div>
    </section>
  );
}
