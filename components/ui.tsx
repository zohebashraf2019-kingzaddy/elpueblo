import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";

/** Link to another website, opens in a new tab */
export function Out({ href, lang, className, children }: { href: string; lang: Lang; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}<span className="sr-only"> {getDict(lang).common.newTab}</span>
    </a>
  );
}

/** Cut-paper banner, like the papel picado hung for fiestas */
export function PapelPicado({ className = "" }: { className?: string }) {
  const colors = ["#FFF5E6", "#C9A15B", "#14683D"];
  return (
    <svg className={`block h-14 w-full md:h-[4.5rem] ${className}`} aria-hidden="true">
      <defs>
        <pattern id="papel" width="288" height="72" patternUnits="userSpaceOnUse">
          {colors.map((c, i) => (
            <path key={c} transform={`translate(${i * 96} 0)`} fill={c} fillRule="evenodd"
              d="M4 0H92V52l-8 9-8-9-8 9-8-9-8 9-4 5-4-5-8-9-8 9-8-9-8 9-8-9-8 9V0Z M48 12c-6 6-6 12 0 18 6-6 6-12 0-18Z M42 33c-8-3-14-1-18 5 7 4 14 3 18-5Z M54 33c8-3 14-1 18 5-7 4-14 3-18-5Z M48 36a4 4 0 1 0 .1 0Z M16 10l5 6-5 6-5-6Z M80 10l5 6-5 6-5-6Z M30 12a3.5 3.5 0 1 0 .1 0Z M66 12a3.5 3.5 0 1 0 .1 0Z M14 34a3 3 0 1 0 .1 0Z M82 34a3 3 0 1 0 .1 0Z" />
          ))}
          <path d="M0 1.5H288" stroke="#261C16" strokeWidth="3" />
        </pattern>
      </defs>
      <rect width="100%" height="72" fill="url(#papel)" />
    </svg>
  );
}

export function PageHead({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="bg-green text-cream">
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-[18ch]">{title}</h1>
        <p className="mt-5 max-w-[58ch] text-lg">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="tile tile-band" aria-hidden="true" />
    </header>
  );
}
