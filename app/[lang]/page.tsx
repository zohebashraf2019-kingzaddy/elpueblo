import Image from "next/image";
import Link from "next/link";
import { Bike, Cake, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { Loop } from "@/components/Loop";
import { OpenNow } from "@/components/OpenNow";
import { Tower } from "@/components/Tower";
import { TruckArt } from "@/components/TruckArt";
import { Out, PapelPicado } from "@/components/ui";
import { Visit } from "@/components/Visit";
import { gallery } from "@/data/gallery";
import { menu } from "@/data/menu";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { truck } from "@/data/truck";
import { activePromotion, hoursRange } from "@/lib/dates";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const revalidate = 1800; // seasonal banner turns on and off by itself
type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "");

export default async function Home({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), c = d.common;
  const promo = activePromotion();
  const to = (p: string) => `/${lang}/${p}`;
  const cards = [
    { ...d.products.pan, href: to("menu?c=pan-dulce"), img: "/images/display-case.jpg", cls: "md:col-span-7", pos: "50% 40%" },
    { ...d.products.cakes, href: to("cakes"), img: "/images/cake-birthday.jpg", cls: "md:col-span-5", pos: "50% 50%" },
    { ...d.products.tortas, href: to("menu?c=tortas"), img: "/images/torta.jpg", cls: "md:col-span-5", pos: "30% 50%" },
    { ...d.products.rosca, href: to("menu?c=temporada"), img: "/images/rosca-boxes.jpg", cls: "md:col-span-7", pos: "30% 60%" },
  ];

  return (
    <>
      <section className="overflow-hidden">
        <div className="wrap grid items-end gap-x-12 pt-8 lg:grid-cols-[1.08fr_1fr] lg:pt-10">
          <div className="pb-10 lg:self-center lg:pb-16">
            <Image src="/images/logo.webp" alt="" width={1200} height={608} priority sizes="(min-width:1024px) 420px, 280px" className="h-auto w-[280px] md:w-[400px]" />
            <h1 className="mt-6">{d.hero.title}</h1>
            <p className="mt-5 max-w-[56ch] text-lg">{d.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={to("menu")} className="btn btn-red"><UtensilsCrossed aria-hidden />{d.hero.menu}</Link>
              <a href="#visit" className="btn btn-green"><MapPin aria-hidden />{d.hero.visit}</a>
              <a href={`tel:${site.tel}`} className="btn btn-line text-green"><Phone aria-hidden />{c.call}</a>
            </div>
          </div>
          <Tower d={d} />
        </div>
        <div className="border-t-[7px] border-gold bg-green text-cream">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-5 text-lg">
            <OpenNow c={c} fallback={hoursRange()} />
            <span>{c.everyDay}, {hoursRange()}</span>
            <Out lang={lang} href={site.links.directions} className="hover:underline">{site.street}, {site.city}</Out>
            <a href={`tel:${site.tel}`} className="font-semibold hover:underline">{site.phone}</a>
          </div>
        </div>
      </section>

      {promo && (
        <section className="bg-red text-white">
          <PapelPicado />
          <div className={`wrap grid items-center gap-10 pb-14 pt-8 md:pb-20 ${promo.image ? "lg:grid-cols-[1fr_1.15fr]" : ""}`}>
            <div>
              <h2>{promo.title[lang]}</h2>
              <p className="mt-4 max-w-[46ch] text-lg">{promo.text[lang]}</p>
              {promo.options && <p className="mt-4 font-display text-2xl font-bold">{promo.options[lang].join(", ")}</p>}
              <a href={`tel:${site.tel}`} className="btn btn-cream mt-7"><Phone aria-hidden />{d.promo.cta}</a>
            </div>
            {promo.image && <div className="relative aspect-[4.2/1] overflow-hidden rounded-xl border-4 border-cream sm:aspect-[3.6/1]"><Image src={promo.image.src} alt={promo.image.alt[lang]} fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover" /></div>}
          </div>
        </section>
      )}

      <section className="section wrap">
        <h2>{d.products.title}</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-12">
          {cards.map((k) => (
            <Link key={k.t} href={k.href} className={`group relative flex min-h-[21rem] items-end overflow-hidden rounded-2xl bg-espresso md:min-h-[27rem] ${k.cls}`}>
              <Image src={k.img} alt="" fill sizes="(min-width:768px) 58vw, 100vw" style={{ objectPosition: k.pos }} className="object-cover" />
              <span className="relative w-full border-t-4 border-gold bg-green px-6 py-4 text-cream group-hover:bg-green-deep">
                <span className="block font-display text-[1.65rem] font-bold leading-tight">{k.t}</span>
                <span className="mt-1 block">{k.d}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-espresso text-cream">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Loop src="/video/vitrina.mp4" poster="/images/vitrina-poster.jpg" label={d.bakeryPage.vTitle} play={c.play} pause={c.pause} className="arch mx-auto aspect-[4/5.6] w-full max-w-[25rem] border-[6px] border-gold" />
          <div>
            <h2>{d.about.title}</h2>
            <p className="mt-5 max-w-[60ch] text-lg">{d.about.lead}</p>
            <p className="mt-4 max-w-[60ch] text-lg">{d.about.more}</p>
            <h3 className="mt-10 text-2xl text-gold">{d.about.favorites}</h3>
            <ul className="mt-3">
              {menu.filter((m) => m.favorite).map((m) => (
                <li key={m.id} className="grid gap-x-6 border-t border-cream/25 py-3.5 sm:grid-cols-[13rem_1fr]">
                  <span className="font-display text-xl font-bold">{m.name[lang]}</span><span>{m.description[lang]}</span>
                </li>
              ))}
            </ul>
            <Link href={to("our-bakery")} className="link mt-6 inline-block py-1">{d.nav.bakery}</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f6d9a4]">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <TruckArt label={d.truckPage.drawing} className="w-full max-lg:order-last" />
          <div>
            <h2>{d.truckHome.title}</h2>
            <p className="mt-5 max-w-[52ch] text-lg">{d.truckHome.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Out lang={lang} href={truck.doordash} className="btn btn-red"><Bike aria-hidden />{d.truckHome.order}</Out>
              <Link href={to("food-truck")} className="btn btn-line text-green-deep">{d.truckHome.more}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2>{d.cakesHome.title}</h2>
          <p className="mt-5 max-w-[50ch] text-lg">{d.cakesHome.text}</p>
          <Link href={to("cakes#inquiry")} className="btn btn-red mt-7"><Cake aria-hidden />{d.cakesHome.cta}</Link>
        </div>
        <div className="grid grid-cols-[1.35fr_1fr] items-end gap-4">
          <Image src="/images/cake-floral.jpg" alt={d.hero.alt1} width={728} height={1162} sizes="(min-width:1024px) 380px, 56vw" className="rounded-2xl" />
          <div className="grid gap-4">
            <Image src="/images/cake-don-julio.jpg" alt="" width={934} height={1138} sizes="(min-width:1024px) 280px, 42vw" className="rounded-2xl" />
            <Image src="/images/cake-birthday.jpg" alt="" width={1120} height={1222} sizes="(min-width:1024px) 280px, 42vw" className="rounded-2xl" />
          </div>
        </div>
      </section>

      <section className="border-y border-gold/50 bg-paper">
        <div className="wrap section">
          <h2>{d.reviews.title}</h2>
          <div className="mt-9 grid gap-x-14 gap-y-9 md:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.name} className="border-l-4 border-red pl-6">
                <blockquote lang="en" className="font-display text-[1.45rem] leading-snug">“{r.text}”</blockquote>
                <figcaption className="mt-3"><strong>{r.name}</strong>, {d.reviews.source}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-11 flex flex-wrap gap-3">
            <Out lang={lang} href={site.links.googleReviews} className="btn btn-green">{d.reviews.google}</Out>
            <Out lang={lang} href={site.links.facebookReviews} className="btn btn-line text-green">{d.reviews.facebook}</Out>
            <Out lang={lang} href={site.links.yelp} className="btn btn-line text-green">{d.reviews.yelp}</Out>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>{d.galleryHome.title}</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {["pan-de-muerto", "churro-cheesecake", "conchas", "vitrina-poster"].map((s) => (
            <div key={s} className="relative aspect-[4/5] overflow-hidden rounded-xl"><Image src={`/images/${s}.jpg`} alt={gallery.find((g) => g.src === `/images/${s}.jpg`)!.alt[lang]} fill sizes="(min-width:768px) 300px, 50vw" className="object-cover" /></div>
          ))}
        </div>
        <p className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
          <Link href={to("gallery")} className="link py-1">{d.galleryHome.cta}</Link>
          <Out lang={lang} href={site.links.instagram} className="link py-1">{d.galleryHome.ig}</Out>
        </p>
      </section>

      <Visit lang={lang} />
    </>
  );
}
