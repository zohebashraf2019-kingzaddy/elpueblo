"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, X } from "lucide-react";
import type { Dict, Lang } from "@/lib/i18n";
import { navItems } from "./nav-items";

function Switch({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname();
  const to = (l: Lang) => path.replace(/^\/(en|es)(?=\/|$)/, `/${l}`);
  const save = (l: Lang) => { document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`; };
  return (
    <div role="group" aria-label={label} className="flex rounded-full border-2 border-green p-0.5 text-sm font-bold">
      {(["en", "es"] as const).map((l) => (
        <Link key={l} href={to(l)} hrefLang={l} lang={l} scroll={false} onClick={() => save(l)} aria-current={l === lang ? "true" : undefined}
          aria-label={l === "en" ? "English" : "Español"}
          className={`grid h-9 min-w-10 place-items-center rounded-full px-2 ${l === lang ? "bg-green text-cream" : "text-green hover:bg-green/10"}`}>
          {l === "en" ? "EN" : "ES"}
        </Link>
      ))}
    </div>
  );
}

export function Header({ lang, n }: { lang: Lang; n: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const items = navItems(n);
  const href = (p: string) => `/${lang}${p ? `/${p}` : ""}`;
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-gold bg-cream">
      <div className="wrap flex h-[4.75rem] items-center gap-4">
        <Link href={href("")} className="mr-auto shrink-0" aria-label={`El Pueblo Bakery, ${n.home}`}>
          <Image src="/images/logo.webp" alt="El Pueblo Bakery" width={1200} height={608} sizes="140px" priority className="h-auto w-[126px]" />
        </Link>
        <nav aria-label={n.label} className="hidden nav:block">
          <ul className="flex items-center text-[.95rem] font-semibold">
            {items.slice(1).map(([p, t]) => {
              const cur = path === href(p);
              return <li key={p}><Link href={href(p)} aria-current={cur ? "page" : undefined} className={`block border-b-2 px-2.5 py-2 ${cur ? "border-red text-red" : "border-transparent hover:border-gold"}`}>{t}</Link></li>;
            })}
          </ul>
        </nav>
        <Switch lang={lang} label={n.language} />
        <Link href={`${href("contact")}#visit`} className="btn btn-red !hidden !min-h-11 !py-2 text-[.95rem] nav:!inline-flex"><MapPin aria-hidden />{n.visit}</Link>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? n.close : n.open} className="grid size-11 place-items-center rounded-full text-green nav:hidden">
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label={n.label} initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-8.5rem)] overflow-y-auto border-b-[3px] border-gold bg-cream nav:hidden">
            <ul className="wrap py-3">
              {items.map(([p, t]) => (
                <li key={p} className="border-b border-gold/40 last:border-0">
                  <Link href={href(p)} aria-current={path === href(p) ? "page" : undefined} className={`block py-3.5 font-display text-xl font-bold ${path === href(p) ? "text-red" : ""}`}>{t}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
