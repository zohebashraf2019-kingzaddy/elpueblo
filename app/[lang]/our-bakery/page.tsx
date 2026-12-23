import Image from "next/image";
import Link from "next/link";
import { Loop } from "@/components/Loop";
import { PageHead } from "@/components/ui";
import { Visit } from "@/components/Visit";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "our-bakery");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), b = d.bakeryPage;
  return (
    <>
      <PageHead title={b.title} intro={d.about.lead} />
      <section className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Image src="/images/display-case.jpg" alt={b.vTitle} width={1121} height={1006} sizes="(min-width:1024px) 560px, 100vw" className="rounded-2xl" />
        <div className="space-y-5 text-lg">
          <h2>{d.about.title}</h2>
          <p>{b.p1}</p><p>{b.p2}</p><p>{b.p3}</p>
          <Link href={`/${lang}/menu`} className="btn btn-red">{d.hero.menu}</Link>
        </div>
      </section>
      <section className="bg-espresso text-cream">
        <div className="wrap section grid items-center gap-10 md:grid-cols-[1fr_1fr_1fr]">
          <div><h2>{b.vTitle}</h2><p className="mt-4 text-lg">{b.vText}</p></div>
          <Loop src="/video/vitrina.mp4" poster="/images/vitrina-poster.jpg" label={b.vTitle} play={d.common.play} pause={d.common.pause} className="arch aspect-[4/6.4] w-full border-[6px] border-gold" />
          <Loop src="/video/conchas.mp4" poster="/images/conchas.jpg" label="Conchas" play={d.common.play} pause={d.common.pause} className="arch aspect-[4/6.4] w-full border-[6px] border-gold" />
        </div>
      </section>
      <Visit lang={lang} />
    </>
  );
}
