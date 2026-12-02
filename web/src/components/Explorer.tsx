"use client";

import { useEffect, useRef } from "react";

export const SHOW_DIVISION_EVENT = "prime:show-division";

/**
 * Tabbed explorer (division explorer on /durem/zevseg, level explorer on /durem/levels).
 * The tabs and panels are static markup rendered on the server; this wrapper only
 * switches which panel is visible and replays the entry animations.
 *   tabs:   .div-tab[data-div=<id>]  (id="tab-<id>")
 *   panels: .div-panel[data-panel=<id>]
 */
export default function Explorer({ children, ...rest }: React.HTMLAttributes<HTMLDivElement> & { "data-explorer"?: boolean | string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isDivisions = rest["data-explorer"] === undefined;

  useEffect(() => {
    const ex = ref.current;
    if (!ex) return;
    const tabs = () => Array.from(ex.querySelectorAll<HTMLButtonElement>(".div-tab"));

    const show = (id: string, focus = false) => {
      tabs().forEach((t) => t.setAttribute("aria-selected", String(t.dataset.div === id)));
      ex.querySelectorAll<HTMLElement>(".div-panel").forEach((p) => {
        const on = p.dataset.panel === id;
        p.hidden = !on;
        if (on) {
          p.querySelectorAll<HTMLElement>(".div-gun, .div-info, .bb i, .div-share .bar span, .lv-big strong, .lv-bar span").forEach((el) => {
            el.style.animation = "none";
            void el.offsetWidth;
            el.style.animation = "";
          });
        }
      });
      if (focus) ex.querySelector<HTMLElement>(`#tab-${id}`)?.focus();
    };

    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>(".div-tab");
      if (t?.dataset.div) show(t.dataset.div);
    };
    const onKey = (e: KeyboardEvent) => {
      const list = tabs();
      const i = list.indexOf(document.activeElement as HTMLButtonElement);
      if (i < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      e.preventDefault();
      const n = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      if (n.dataset.div) show(n.dataset.div, true);
    };
    const onShow = (e: Event) => {
      show((e as CustomEvent<string>).detail);
      ex.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    ex.addEventListener("click", onClick);
    ex.addEventListener("keydown", onKey);
    if (isDivisions) window.addEventListener(SHOW_DIVISION_EVENT, onShow);
    return () => {
      ex.removeEventListener("click", onClick);
      ex.removeEventListener("keydown", onKey);
      window.removeEventListener(SHOW_DIVISION_EVENT, onShow);
    };
  }, [isDivisions]);

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}
