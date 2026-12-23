import Image from "next/image";
import type { Dict } from "@/lib/i18n";
import { Loop } from "./Loop";

/** The bell tower from the logo at full size: one bell arch over two small ones, with the bakery inside. */
export function Tower({ d }: { d: Dict }) {
  return (
    <div className="relative mx-auto aspect-[560/690] w-full max-w-[33rem]">
      <svg viewBox="0 0 560 690" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path d="M30 690V120L236 23 530 119V690Z" fill="#14683D" />
        <path d="M30 690V120L78 97V690Z" fill="#0E4C2C" />
        <path d="M4 142 30 118 236 22 532 118 556 142" fill="none" stroke="#C9A15B" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M112 454H496" stroke="#C9A15B" strokeWidth="11" strokeLinecap="round" />
      </svg>
      <div className="arch absolute left-[21.5%] top-[19.5%] h-[45.5%] w-[65.5%] bg-espresso">
        <Loop src="/video/conchas.mp4" poster="/images/conchas.jpg" label={d.products.pan.t} play={d.common.play} pause={d.common.pause} className="h-full w-full" />
        <svg viewBox="0 0 80 92" className="bell absolute left-1/2 top-0 w-[17%] -translate-x-1/2 drop-shadow-lg" aria-hidden="true">
          <path d="M40 0V20" stroke="#C9A15B" strokeWidth="5" />
          <circle cx="40" cy="79" r="8" fill="#C9A15B" />
          <path d="M40 16c-17 0-23 13-24 30-1 14-4 20-12 27h72c-8-7-11-13-12-27-1-17-7-30-24-30Z" fill="#14683D" stroke="#C9A15B" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="arch absolute bottom-0 left-[21.5%] h-[28.5%] w-[29.5%]"><Image src="/images/cake-floral.jpg" alt={d.hero.alt1} fill sizes="170px" className="object-cover object-[50%_35%]" /></div>
      <div className="arch absolute bottom-0 left-[57.5%] h-[28.5%] w-[29.5%]"><Image src="/images/pan-de-muerto.jpg" alt={d.hero.alt2} fill sizes="170px" className="object-cover object-[50%_60%]" /></div>
    </div>
  );
}
