import { GalleryGrid } from "@/components/GalleryGrid";
import { Out, PageHead } from "@/components/ui";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "gallery");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = getDict(lang), g = d.galleryPage;
  return (
    <>
      <PageHead title={g.title} intro={g.intro} />
      <section className="wrap section"><GalleryGrid shots={gallery} lang={lang} t={g} play={d.common.play} /></section>
      <section className="bg-red text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
          <div><h2 className="!text-3xl">{site.instagramHandle}</h2><p className="mt-2 text-lg">{g.ig}</p></div>
          <Out lang={lang} href={site.links.instagram} className="btn btn-cream">{d.common.instagram}</Out>
        </div>
      </section>
    </>
  );
}
