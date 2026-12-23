"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Silent looping video. Plays only while on screen and stays still for people who prefer less motion. */
export function Loop({ src, poster, label, play, pause, className = "" }: { src: string; poster: string; label: string; play: string; pause: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label}
        onPlay={() => setOn(true)} onPause={() => setOn(false)} className="absolute inset-0 h-full w-full object-cover" />
      <button type="button" onClick={toggle} aria-label={on ? pause : play}
        className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-espresso/75 text-cream hover:bg-espresso">
        {on ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
      </button>
    </div>
  );
}
