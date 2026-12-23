import { AtSign, MapPin, Phone, ThumbsUp } from "lucide-react";
import { site } from "@/data/site";
import { hoursRange } from "@/lib/dates";
import { getDict, type Lang } from "@/lib/i18n";
import { OpenNow } from "./OpenNow";
import { Out } from "./ui";

export function Visit({ lang }: { lang: Lang }) {
  const d = getDict(lang), c = d.common;
  return (
    <section id="visit" className="bg-green text-cream">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-16 md:px-12 lg:py-24 lg:pl-[max(1.25rem,calc((100vw-76rem)/2))]">
          <h2>{d.visit.title}</h2>
          <p className="mt-5 text-lg"><OpenNow c={c} fallback={hoursRange()} /></p>
          <dl className="mt-7 grid gap-5 sm:grid-cols-2">
            <div><dt className="text-sm opacity-85">{c.address}</dt><dd className="font-display text-2xl font-bold">{site.street}<br />{site.city}, {site.state} {site.zip}</dd></div>
            <div><dt className="text-sm opacity-85">{c.hours}</dt><dd className="font-display text-2xl font-bold">{c.everyDay}<br />{hoursRange()}</dd></div>
            <div><dt className="text-sm opacity-85">{c.phone}</dt><dd><a className="font-display text-2xl font-bold hover:underline" href={`tel:${site.tel}`}>{site.phone}</a></dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Out lang={lang} href={site.links.directions} className="btn btn-cream"><MapPin aria-hidden />{c.directions}</Out>
            <a href={`tel:${site.tel}`} className="btn btn-line"><Phone aria-hidden />{c.callNow}</a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
            <li><Out lang={lang} href={site.links.instagram} className="link inline-flex items-center gap-2 py-1"><AtSign size={18} aria-hidden />{c.instagram}</Out></li>
            <li><Out lang={lang} href={site.links.facebook} className="link inline-flex items-center gap-2 py-1"><ThumbsUp size={18} aria-hidden />{c.facebook}</Out></li>
            <li><Out lang={lang} href={site.links.yelp} className="link inline-flex items-center gap-2 py-1">{c.yelp}</Out></li>
          </ul>
        </div>
        <iframe title={d.visit.map} src={`${site.links.mapEmbed}&hl=${lang}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[24rem] w-full border-0 bg-paper lg:h-full" />
      </div>
    </section>
  );
}
