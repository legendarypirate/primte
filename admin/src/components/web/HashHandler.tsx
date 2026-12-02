"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * 1. Old links from the single-page site (prime.mn/#/surgalt/course1) → /surgalt/course1.
 * 2. Links to an accordion (/durem#safety) open that <details> and scroll to it.
 */
export default function HashHandler() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const apply = () => {
      const h = window.location.hash;
      if (h.startsWith("#/")) {
        const [path, frag] = h.slice(2).split("#");
        const clean = path.replace(/\/$/, "");
        // /login is the admin login here; the members' login moved to /nevtrekh
        router.replace("/" + (clean === "login" ? "nevtrekh" : clean) + (frag ? "#" + frag : ""));
        return;
      }
      if (h.length < 2) return;
      const el = document.getElementById(decodeURIComponent(h.slice(1)));
      if (el instanceof HTMLDetailsElement) el.open = true;
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [pathname, router]);

  return null;
}
