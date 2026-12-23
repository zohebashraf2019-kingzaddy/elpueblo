import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { MenuGrid } from "@/components/MenuGrid";
import { PageHead } from "@/components/ui";
import { menu } from "@/data/menu";
import { site } from "@/data/site";
import { inSeason } from "@/lib/dates";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const revalidate = 1800;
type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "menu");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), m = d.menuPage;
  const items = menu.map((i) => ({ ...i, season: i.season ? (inSeason(i.season) ? "in" : "out") as "in" | "out" : undefined }));
  return (
    <>
      <PageHead title={m.title} intro={m.intro}><a href={`tel:${site.tel}`} className="btn btn-cream"><Phone aria-hidden />{site.phone}</a></PageHead>
      <section className="wrap section"><Suspense><MenuGrid items={items} lang={lang} t={m} tel={site.tel} /></Suspense></section>
      <section className="bg-[#f6d9a4]">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
          <div><h2 className="!text-3xl">{m.hot}</h2><p className="mt-2 text-lg">{m.hotText}</p></div>
          <Link href={`/${lang}/food-truck`} className="btn btn-red">{d.truckHome.more}</Link>
        </div>
      </section>
    </>
  );
}
