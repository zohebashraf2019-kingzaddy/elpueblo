import Image from "next/image";
import Link from "next/link";
import { Cake, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { site } from "@/data/site";
import { hoursRange } from "@/lib/dates";
import { getDict, type Lang } from "@/lib/i18n";
import { navItems } from "./nav-items";
import { Out } from "./ui";

export function Footer({ lang }: { lang: Lang }) {
  const d = getDict(lang), f = d.footer, c = d.common;
  return (
    <footer className="bg-green-deep text-cream">
      <div className="tile tile-band" aria-hidden="true" />
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <div className="inline-block rounded-2xl bg-cream p-3 pb-2"><Image src="/images/logo.webp" alt="El Pueblo Bakery" width={1200} height={608} sizes="200px" className="h-auto w-[190px]" /></div>
          <p className="mt-5 max-w-[34ch]">{f.about}</p>
        </div>
        <nav aria-label={f.explore}>
          <h2 className="text-xl">{f.explore}</h2>
          <ul className="mt-3">{navItems(d.nav).map(([p, t]) => <li key={p}><Link className="inline-block py-1.5 hover:underline" href={`/${lang}${p ? `/${p}` : ""}`}>{t}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="text-xl">{f.visit}</h2>
          <address className="mt-3 not-italic">
            <p>{site.street}<br />{site.city}, {site.state} {site.zip}</p>
            <a className="mt-2 inline-block py-1.5 font-semibold hover:underline" href={`tel:${site.tel}`}>{site.phone}</a>
          </address>
          <p className="mt-2">{c.everyDay}<br />{hoursRange()}</p>
        </div>
        <div>
          <h2 className="text-xl">{f.follow}</h2>
          <ul className="mt-3">
            {([["Instagram", site.links.instagram], ["Facebook", site.links.facebook], ["Yelp", site.links.yelp], ["Google", site.links.googleReviews]] as const).map(([t, h]) =>
              <li key={t}><Out lang={lang} href={h} className="inline-block py-1.5 hover:underline">{t}</Out></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/25">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-5 text-sm">
          <p>© {new Date().getFullYear()} {site.name}. {f.rights}</p>
          <Link href={`/${lang}/privacy`} className="underline underline-offset-4">{f.privacy}</Link>
          {site.credit.show && <p>{f.credit} <Out lang={lang} href={site.credit.url} className="underline underline-offset-4">{site.credit.label}</Out></p>}
        </div>
      </div>
    </footer>
  );
}

export function MobileBar({ lang }: { lang: Lang }) {
  const d = getDict(lang), b = d.bar;
  const cls = "flex h-[4.25rem] flex-col items-center justify-center gap-1 text-[.8rem] font-semibold active:bg-green-deep";
  return (
    <nav aria-label={b.call + ", " + b.menu + ", " + b.directions} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t-[3px] border-gold bg-green pb-[env(safe-area-inset-bottom)] text-cream md:hidden">
      <a href={`tel:${site.tel}`} className={cls}><Phone size={20} aria-hidden />{b.call}</a>
      <Link href={`/${lang}/menu`} className={cls}><UtensilsCrossed size={20} aria-hidden />{b.menu}</Link>
      <Out lang={lang} href={site.links.directions} className={cls}><MapPin size={20} aria-hidden />{b.directions}</Out>
      <Link href={`/${lang}/cakes#inquiry`} className={cls}><Cake size={20} aria-hidden />{b.inquire}</Link>
    </nav>
  );
}
