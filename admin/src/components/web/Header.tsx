"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/web/providers/AuthProvider";

const NAV = [
  { href: "/about", key: "about", label: "Танилцуулга" },
  { href: "/surgalt", key: "surgalt", label: "Сургалт" },
  { href: "/temtseen", key: "temtseen", label: "Тэмцээн" },
  { href: "/durem", key: "durem", label: "Спортын дүрэм" },
  { href: "/gishuunchlel", key: "gishuunchlel", label: "Гишүүнчлэл" },
];

export default function Header() {
  const pathname = usePathname();
  const top = pathname.split("/")[1] || "";
  const { user } = useAuth();
  // the phone menu is open "for" one path, so it closes by itself on navigation
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  // ...and when the registration popup opens
  useEffect(() => {
    const close = () => setOpenFor(null);
    window.addEventListener("prime:close-menu", close);
    return () => window.removeEventListener("prime:close-menu", close);
  }, []);

  const authHref = user ? "/account" : "/nevtrekh";
  const authLabel = user ? "Миний бүртгэл" : "Нэвтрэх";
  const authKey = user ? "account" : "nevtrekh";
  const current = (k: string) => (k === top ? ("page" as const) : undefined);

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 10, height: 0, padding: "0 20px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", paddingTop: 16 }}>
        <nav aria-label="Үндсэн цэс" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "10px 10px 10px 20px", borderRadius: 999, background: "rgba(22,23,27,.82)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.08)" }}>
          <Link href="/" aria-label="Prime — нүүр хуудас" style={{ display: "flex", alignItems: "center", gap: 10, color: "#FFFFFF" }}>
            <span style={{ width: 36, height: 36, borderRadius: 12, background: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B0C0E" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
              </svg>
            </span>
            <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 18, letterSpacing: ".04em" }}>PRIME</span>
          </Link>
          <div className="nav-links" style={{ display: "flex", flexWrap: "wrap", gap: 28, fontSize: 15, fontWeight: 600 }}>
            {NAV.map((n) => (
              <Link key={n.key} className="navlink" href={n.href} aria-current={current(n.key)}>{n.label}</Link>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Link className="btn-g nav-login" href={authHref} aria-current={current(authKey)} style={{ padding: "12px 20px", borderRadius: 999, color: "#E8E9EC", fontWeight: 600, fontSize: 15, background: "rgba(255,255,255,.06)" }}>
              {authLabel}
            </Link>
            <a className="btn-y" href="#" data-register="trial" style={{ padding: "12px 22px", borderRadius: 999, color: "#0B0C0E", background: "#D8AE4A", fontWeight: 700, fontSize: 15 }}>
              Захиалах
            </a>
            <button type="button" className="burger" aria-label="Цэс" aria-expanded={open} aria-controls="mmenu" onClick={() => setOpenFor(open ? null : pathname)}
              style={{ width: 46, height: 46, border: 0, borderRadius: 999, cursor: "pointer", background: "rgba(255,255,255,.08)", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8E9EC" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </nav>
        <div id="mmenu" className="mmenu" hidden={!open} style={{ marginTop: 8, padding: 10, borderRadius: 24, background: "#15161A", border: "1px solid rgba(255,255,255,.08)", flexDirection: "column" }}>
          <Link href="/">Нүүр</Link>
          {NAV.map((n) => <Link key={n.key} href={n.href}>{n.label}</Link>)}
          <Link href={authHref}>{authLabel}</Link>
        </div>
      </div>
    </header>
  );
}
