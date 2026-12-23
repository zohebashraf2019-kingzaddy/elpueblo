import Image from "next/image";
import { Phone } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHead } from "@/components/ui";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "cakes");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), k = d.cakesPage;
  const live = Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_TO_EMAIL && process.env.INQUIRY_FROM_EMAIL);
  return (
    <>
      <PageHead title={k.title} intro={k.intro}>
        <a href="#inquiry" className="btn btn-cream">{d.cakesHome.cta}</a>
        <a href={`tel:${site.tel}`} className="btn btn-line"><Phone aria-hidden />{site.phone}</a>
      </PageHead>
      <section className="wrap section">
        <h2>{k.recent}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {["cake-floral", "cake-don-julio", "cake-birthday"].map((n) => {
            const s = gallery.find((g) => g.src.includes(n))!;
            return <div key={n} className="relative aspect-[4/5] overflow-hidden rounded-xl"><Image src={s.src} alt={s.alt[lang]} fill sizes="(min-width:640px) 400px, 100vw" className="object-cover" /></div>;
          })}
        </div>
      </section>
      <section id="inquiry" className="border-t border-gold/50 bg-paper">
        <div className="wrap section max-w-[54rem]">
          <h2>{k.formTitle}</h2>
          <p className="mt-5 rounded-xl border-2 border-gold bg-cream px-5 py-4 font-medium">{k.notice}</p>
          {!live && <p className="mt-4">{k.offline} <a className="link whitespace-nowrap" href={`tel:${site.tel}`}>{site.phone}</a></p>}
          <InquiryForm lang={lang} f={d.form} live={live} tel={site.tel} phone={site.phone} callLabel={d.common.callNow} />
        </div>
      </section>
    </>
  );
}
