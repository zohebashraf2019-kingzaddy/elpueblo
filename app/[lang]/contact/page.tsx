import Link from "next/link";
import { Cake, Phone } from "lucide-react";
import { PageHead } from "@/components/ui";
import { Visit } from "@/components/Visit";
import { site } from "@/data/site";
import { truck } from "@/data/truck";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "contact");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), c = d.contactPage;
  return (
    <>
      <PageHead title={c.title} intro={c.intro}><a href={`tel:${site.tel}`} className="btn btn-cream"><Phone aria-hidden />{site.phone}</a></PageHead>
      <section className="wrap section grid gap-10 md:grid-cols-2">
        <div className="border-t-4 border-red pt-6"><h2 className="!text-3xl">{c.cakeQ}</h2><p className="mt-3 text-lg">{d.cakesHome.text}</p><Link href={`/${lang}/cakes#inquiry`} className="btn btn-red mt-6"><Cake aria-hidden />{d.cakesHome.cta}</Link></div>
        <div className="border-t-4 border-green pt-6"><h2 className="!text-3xl">{truck.name}</h2><p className="mt-3 text-lg">{d.truckHome.text}</p><a href={`tel:${truck.tel}`} className="btn btn-green mt-6"><Phone aria-hidden />{truck.phone}</a></div>
      </section>
      <Visit lang={lang} />
    </>
  );
}
