"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COURSES, COURSE_FILTERS, HOME_FILTERS, HOME_IDS, type Course } from "@/lib/web/courses";
import { G } from "@/lib/web/config";

function Filters({ items, sel, onSelect, gap }: { items: [string, string][]; sel: string; onSelect: (id: string) => void; gap: number }) {
  return (
    <div role="group" aria-label={gap === 8 ? "Шүүлтүүр" : "Сургалт шүүх"} style={{ display: "flex", flexWrap: "wrap", gap, padding: 6, borderRadius: 999, background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
      {items.map(([id, label]) => {
        const on = id === sel;
        return (
          <button key={id} type="button" data-filter={id} aria-pressed={on} onClick={() => onSelect(id)}
            style={{ minHeight: 44, padding: "10px 18px", borderRadius: 999, border: 0, cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 700, background: on ? G : "transparent", color: on ? "#0B0C0E" : "#C9CBD1" }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Actions({ c }: { c: Course }) {
  if (c.soon) {
    return (
      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <span style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, borderRadius: 14, background: "rgba(255,255,255,.06)", color: "#8D919A", fontWeight: 700, fontSize: 15 }}>Тун удахгүй</span>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
      <button type="button" className="btn-y" data-register={c.id} style={{ border: 0, cursor: "pointer", fontFamily: "Inter, sans-serif", flex: 1, minHeight: 48, padding: 14, borderRadius: 14, background: G, color: "#0B0C0E", fontWeight: 700, fontSize: 15 }}>Бүртгүүлэх</button>
      <Link className="btn-g" href={c.link!} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, borderRadius: 14, background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: 600, fontSize: 15 }}>Дэлгэрэнгүй</Link>
    </div>
  );
}

function ImgBox({ c, h }: { c: Course; h: number }) {
  const badge = { position: "absolute" as const, top: 14, padding: "7px 12px", borderRadius: 999, background: "rgba(11,12,14,.82)", fontSize: 12 };
  return (
    <div style={{ position: "relative", height: h, margin: "10px 10px 0", borderRadius: 20, background: "#1E2026", overflow: "hidden" }}>
      <Image src={c.img} alt={c.title} fill sizes="(max-width: 760px) 100vw, 33vw" className={c.soon ? "course-soon" : undefined} style={{ objectFit: "cover" }} />
      <span style={{ ...badge, left: 14, color: G, fontWeight: 800, letterSpacing: ".06em" }}>{c.tag}</span>
      <span style={{ ...badge, right: 14, color: "#E8E9EC", fontWeight: 700 }}>{c.soon ? "Тун удахгүй" : c.age}</span>
    </div>
  );
}

function PriceTags({ c }: { c: Course }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 13, color: "#C9CBD1" }}>
      <span style={{ padding: "6px 10px", borderRadius: 10, background: "rgba(255,255,255,.05)" }}>{c.length}</span>
      <span style={{ padding: "6px 10px", borderRadius: 10, background: "rgba(216,174,74,.12)", color: G, fontWeight: 700 }}>{c.price}</span>
    </div>
  );
}

function Card({ c, i, animate, full }: { c: Course; i: number; animate: boolean; full: boolean }) {
  return (
    <article className={`lift ${animate ? "card-in" : "pop"}`} style={{ display: "flex", flexDirection: "column", borderRadius: 28, background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden", "--i": i }}>
      <ImgBox c={c} h={full ? 190 : 200} />
      <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <h3 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 20, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.25 }}>{c.title}</h3>
        <p style={{ margin: 0, color: "#A9ACB4", fontSize: 15, lineHeight: 1.6, flex: 1 }}>{c.text}</p>
        {c.price && <PriceTags c={c} />}
        {full && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 14px", borderRadius: 14, background: "rgba(255,255,255,.04)", fontSize: 13, color: "#C9CBD1", lineHeight: 1.5 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: 2 }}>
              <circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" />
            </svg>
            <span><strong style={{ color: "#FFFFFF" }}>Хэнд:</strong> {c.who}</span>
          </div>
        )}
        <Actions c={c} />
      </div>
    </article>
  );
}

const h2Style = { margin: 0, fontFamily: "Montserrat, sans-serif", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-.01em" };

/** Home page: "Онцлох сургалтууд" with filters. */
export function HomeCourses() {
  const [sel, setSel] = useState("all");
  const [animate, setAnimate] = useState(false); // play the card animation only after a filter click
  const list = HOME_IDS.map((id) => COURSES.find((c) => c.id === id)!).filter((c) => sel === "all" || c.id === sel);
  return (
    <section id="programs" style={{ marginTop: 96 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 32 }}>
        <h2 className="rise" style={{ ...h2Style, fontSize: "clamp(28px, 3vw, 40px)" }}>Онцлох сургалтууд</h2>
        <Filters items={HOME_FILTERS} sel={sel} gap={8} onSelect={(id) => { setAnimate(true); setSel(id); }} />
      </div>
      <div key={sel} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {list.map((c, i) => <Card key={c.id} c={c} i={i} animate={animate} full={false} />)}
      </div>
    </section>
  );
}

/** /surgalt page: all programmes with filters. */
export function CourseCatalog() {
  const [sel, setSel] = useState("all");
  const [animate, setAnimate] = useState(false); // play the card animation only after a filter click
  const list = sel === "all" ? COURSES : COURSES.filter((c) => c.grp === sel);
  return (
    <section id="programs" style={{ marginTop: 88 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <h2 className="rise" style={{ ...h2Style, fontSize: "clamp(26px, 3vw, 38px)" }}>
          Бүх хөтөлбөр <span style={{ color: "#6E727B", fontWeight: 500 }}>({list.length})</span>
        </h2>
        <Filters items={COURSE_FILTERS} sel={sel} gap={6} onSelect={(id) => { setAnimate(true); setSel(id); }} />
      </div>
      <div key={sel} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
        {list.map((c, i) => <Card key={c.id} c={c} i={i} animate={animate} full />)}
      </div>
    </section>
  );
}
