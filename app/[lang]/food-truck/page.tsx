import Image from "next/image";
import Link from "next/link";
import { Bike, Phone } from "lucide-react";
import { TruckArt } from "@/components/TruckArt";
import { Out } from "@/components/ui";
import { site } from "@/data/site";
import { truck } from "@/data/truck";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "food-truck");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), t = d.truckPage;
  return (
    <>
      <header className="bg-[#f6d9a4]">
        <div className="wrap grid items-center gap-8 pb-12 pt-14 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <h1>{t.title}</h1>
            <p className="mt-5 max-w-[50ch] text-lg">{t.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Out lang={lang} href={truck.doordash} className="btn btn-red"><Bike aria-hidden />{t.order}</Out>
              <a href={`tel:${truck.tel}`} className="btn btn-line text-green-deep"><Phone aria-hidden /><span>{t.call} <span className="whitespace-nowrap">{truck.phone}</span></span></a>
            </div>
          </div>
          <TruckArt label={t.drawing} className="w-full" />
        </div>
        <div className="tile tile-band" aria-hidden="true" />
      </header>
      <section className="wrap section max-w-[58rem]">
        <h2>{t.menuTitle}</h2>
        <ul className="mt-7">
          {truck.menu.map((m) => (
            <li key={m.name.en} className="grid gap-x-8 gap-y-1 border-t-2 border-gold/60 py-5 md:grid-cols-[17rem_1fr] md:items-baseline">
              <h3 className="text-2xl text-red">{m.name[lang]}</h3><p className="text-lg">{m.items[lang]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg"><Out lang={lang} href={truck.doordash} className="link">{t.prices}</Out></p>
        <p className="mt-4 text-lg">{t.where} <Out lang={lang} href={site.links.directions} className="link">{d.common.directions}</Out></p>
      </section>
      <section className="bg-green text-cream">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-[1fr_1fr_.9fr]">
          <div><h2 className="!text-[2.1rem]">{t.cateringTitle}</h2><p className="mt-4 text-lg">{t.cateringText}</p><a href={`tel:${truck.tel}`} className="btn btn-cream mt-6"><Phone aria-hidden />{truck.phone}</a></div>
          <div><h2 className="!text-[2.1rem]">{t.pairTitle}</h2><p className="mt-4 text-lg">{t.pairText}</p><Link href={`/${lang}/menu`} className="btn btn-line mt-6">{d.hero.menu}</Link></div>
          <div className="arch mx-auto aspect-[4/5] w-full max-w-[21rem] border-[6px] border-gold"><Image src="/images/conchas.jpg" alt="Conchas" fill sizes="340px" className="object-cover object-bottom" /></div>
        </div>
      </section>
    </>
  );
}
