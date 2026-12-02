"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/web/config";
import { prefersReducedMotion } from "@/lib/web/validate";

/* Нүүрний зураг 5 секунд тутам солигдоно */
const SLIDES = [
  { src: "/images/hero.jpg", pos: "60% 30%" },
  { src: "/images/competition.jpg", pos: "50% 35%" },
  { src: "/images/training.jpg", pos: "50% 30%" },
  { src: "/images/membership.jpg", pos: "60% 50%" },
];

export default function HeroSlides() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let t: ReturnType<typeof setInterval> | null = null;
    const start = () => { if (!t) t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), CONFIG.SLIDE_MS); };
    const stop = () => { if (t) clearInterval(t); t = null; };
    const onVis = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", onVis);
    return () => { stop(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return (
    <div className="slides" aria-hidden="true">
      {SLIDES.map((s, n) => (
        <Image key={s.src} className={`slide${n === i ? " is-active" : ""}`} src={s.src} alt="" fill sizes="100vw"
          priority={n === 0} style={{ objectPosition: s.pos }} />
      ))}
    </div>
  );
}
