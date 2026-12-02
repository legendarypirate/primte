"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/web/validate";

/** Number that counts up from 0 every time it scrolls into view (or its tab panel is shown). */
export default function CountUp({ to, className, ...rest }: { to: number } & React.HTMLAttributes<HTMLSpanElement>) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !to || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), dur = 900;
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = String(Math.round(to * e));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && run()), { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);

  return (
    <span ref={ref} className={["count-up", className].filter(Boolean).join(" ")} {...rest}>
      {to}
    </span>
  );
}
