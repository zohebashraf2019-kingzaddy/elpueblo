"use client";
import { useEffect, useState } from "react";
import { openStatus } from "@/lib/dates";
import type { Dict } from "@/lib/i18n";

export function OpenNow({ c, fallback }: { c: Dict["common"]; fallback: string }) {
  const [s, set] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => set(openStatus(c));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [c]);
  return (
    <span className="inline-flex items-center gap-2.5 font-semibold">
      <span aria-hidden className={`size-3 rounded-full ${s?.open ? "bg-[#7ddc8f]" : "bg-gold"}`} />
      {s?.text ?? fallback}
    </span>
  );
}
