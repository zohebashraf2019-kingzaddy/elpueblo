import { site } from "@/data/site";
import { getDict, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };
export const generateMetadata = ({ params }: P) => pageMeta(params, "privacy");

export default async function Page({ params }: P) {
  const { lang } = await params;
  const p = getDict(lang).privacy;
  return (
    <article className="wrap section max-w-[46rem]">
      <h1>{p.title}</h1>
      {p.body.map(([h, t]) => <section key={h} className="mt-8"><h2 className="!text-2xl">{h}</h2><p className="mt-2">{t}</p></section>)}
      <p className="mt-8"><a className="link" href={`tel:${site.tel}`}>{site.phone}</a></p>
    </article>
  );
}
