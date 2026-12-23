"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import type { Category, MenuItem } from "@/data/menu";
import type { Dict, Lang } from "@/lib/i18n";

type Item = Omit<MenuItem, "season"> & { season?: "in" | "out" };
const cats: Category[] = ["pan-dulce", "pasteles", "tortas", "temporada"];

export function MenuGrid({ items, lang, t, tel }: { items: Item[]; lang: Lang; t: Dict["menuPage"]; tel: string }) {
  const from = useSearchParams().get("c") as Category | null;
  const [cat, setCat] = useState<Category | "all">(from && cats.includes(from) ? from : "all");
  const pick = (c: Category | "all") => {
    setCat(c);
    history.replaceState(null, "", c === "all" ? location.pathname : `?c=${c}`);
  };
  const status = (i: Item) => (i.season === "out" ? t.outSeason : i.availability === "unavailable" ? t.unavailable : i.season === "in" ? t.inSeason : t[i.availability]);

  return (
    <>
      <div role="group" aria-label={t.filter} className="flex flex-wrap gap-2.5">
        {(["all", ...cats] as const).map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => pick(c)}
            className={`min-h-11 rounded-full border-2 border-green px-5 font-semibold ${cat === c ? "bg-green text-cream" : "text-green hover:bg-green/10"}`}>{t[c]}</button>
        ))}
      </div>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.filter((i) => cat === "all" || i.category === cat).map((i) => {
            const off = i.season === "out" || i.availability === "unavailable";
            return (
              <motion.li key={i.id} layout exit={{ opacity: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  {i.image ? <Image src={i.image} alt={i.name[lang]} fill sizes="(min-width:1024px) 390px, (min-width:640px) 50vw, 100vw" className={`object-cover ${off ? "saturate-50" : ""}`} />
                    : <div className="tile h-full w-full" aria-hidden="true" />}
                </div>
                <h2 className="mt-4 !text-2xl">{i.name[lang]}</h2>
                {i.name.en !== i.name.es && <p lang={lang === "en" ? "es" : "en"} className="mt-0.5 text-[#6b5a4c]">{i.name[lang === "en" ? "es" : "en"]}</p>}
                <p className="mt-2">{i.description[lang]}</p>
                <p className="mt-3"><strong>{i.price ?? t.price}</strong><br /><span className={off ? "text-[#6b5a4c]" : "text-green"}>{status(i)}</span></p>
                <div className="mt-auto pt-4">
                  {i.category === "pasteles"
                    ? <Link href={`/${lang}/cakes#inquiry`} className="btn btn-line !min-h-11 !py-2 text-red" aria-label={`${t.inquire}: ${i.name[lang]}`}>{t.inquire}</Link>
                    : <a href={`tel:${tel}`} className="btn btn-line !min-h-11 !py-2 text-green" aria-label={`${t.callAbout}: ${i.name[lang]}`}><Phone aria-hidden />{t.callAbout}</a>}
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </>
  );
}
