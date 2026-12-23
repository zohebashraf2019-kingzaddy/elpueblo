"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { Shot } from "@/data/gallery";
import type { Dict, Lang } from "@/lib/i18n";

export function GalleryGrid({ shots, lang, t, play }: { shots: Shot[]; lang: Lang; t: Dict["galleryPage"]; play: string }) {
  const [at, setAt] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const go = useCallback((n: number) => setAt((i) => (i === null ? i : (i + n + shots.length) % shots.length)), [shots.length]);
  useEffect(() => { if (at !== null && !dlg.current?.open) dlg.current?.showModal(); }, [at]);
  useEffect(() => { document.body.style.overflow = at === null ? "" : "hidden"; return () => { document.body.style.overflow = ""; }; }, [at]);
  const s = at === null ? null : shots[at];
  const btn = "grid size-12 place-items-center rounded-full bg-cream text-espresso hover:bg-white";

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-5">
        {shots.map((x, i) => (
          <li key={x.src} className="mb-3 break-inside-avoid md:mb-5">
            <button type="button" onClick={() => setAt(i)} aria-label={`${x.video ? play : t.open}: ${x.alt[lang]}`} className="relative block w-full overflow-hidden rounded-xl">
              <Image src={x.src} alt={x.alt[lang]} width={x.w} height={x.h} sizes="(min-width:768px) 400px, 50vw" className="w-full" />
              {x.video && <span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-cream/95 text-red"><Play aria-hidden fill="currentColor" /></span></span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} onClose={() => setAt(null)} aria-label={t.title} onClick={(e) => e.target === dlg.current && dlg.current.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-auto max-h-none w-[min(100vw,70rem)] max-w-none overflow-hidden bg-transparent p-3 text-cream">
        <AnimatePresence mode="wait">
          {s && (
            <motion.div key={s.src} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5} onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1); }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="touch-pan-y">
              {s.video
                ? <video src={s.video} poster={s.src} controls autoPlay muted loop playsInline aria-label={s.alt[lang]} className="mx-auto max-h-[72dvh] max-w-full rounded-xl" />
                : <Image src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} sizes="100vw" draggable={false} className="mx-auto h-auto max-h-[72dvh] w-auto max-w-full rounded-xl" />}
              <p className="mt-3 text-center">{s.alt[lang]}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className={btn} onClick={() => go(-1)} aria-label={t.prev}><ChevronLeft aria-hidden /></button>
          <button type="button" className={btn} onClick={() => dlg.current?.close()} aria-label={t.close}><X aria-hidden /></button>
          <button type="button" className={btn} onClick={() => go(1)} aria-label={t.next}><ChevronRight aria-hidden /></button>
        </div>
      </dialog>
    </>
  );
}
