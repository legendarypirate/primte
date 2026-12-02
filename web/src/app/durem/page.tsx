import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Спортын дүрэм" };

export default function RulesPage() {
  return (
    <div data-page="durem">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "56vh", minHeight: "480px", maxHeight: "620px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/training.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} priority />
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,12,14,.92) 0%, rgba(11,12,14,.65) 50%, rgba(11,12,14,.25) 100%)" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(11,12,14,1) 0%, rgba(11,12,14,0) 45%)" }}></div>
        <div className="hero-in" style={{ position: "relative", zIndex: "1", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "140px 20px 52px", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
          <nav aria-label="Breadcrumb" style={{ display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "14px", color: "#B5B8BF" }}>
            <Link className="navlink" href="/">
              Нүүр
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Спортын дүрэм
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Спортын дүрэм
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            IPSC Action Air-ийн олон улсад мөрдөгдөж буй дүрэм болон Монгол орчуулга.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Аюулгүй ажиллагаа
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              DQ
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Hit factor
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section style={{ marginTop: "64px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Дүрмийн баримт бичиг
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
              <a className="lift pop" href="http://www.ipsc.org/pdf/RulesAir.pdf" target="_blank" rel="noopener" style={{ padding: "30px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px", color: "#E8E9EC" }}>
                <span style={{ alignSelf: "flex-start", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  PDF
                </span>
                <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.3" }}>
                  Олон улсад мөрдөгдөж буй Action Air Rules
                </span>
                <span style={{ fontSize: "15px", color: "#A9ACB4" }}>
                  IPSC-ийн албан ёсны дүрмийн ном (англи хэлээр, PDF)
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", fontWeight: "700", color: "#D8AE4A" }}>
                  Нээх{" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8"></path>
                  </svg>
                </span>
              </a>
              <a className="lift pop" href="https://docs.google.com/document/d/1h3iHMYfxkgEWept6B7WBXdsKbYDSN54mm8Pg19sekRk/edit?usp=sharing" target="_blank" rel="noopener" style={{ padding: "30px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px", color: "#E8E9EC" }}>
                <span style={{ alignSelf: "flex-start", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  Docs
                </span>
                <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.3" }}>
                  Орчуулагдаж буй Action Air Rules
                </span>
                <span style={{ fontSize: "15px", color: "#A9ACB4" }}>
                  Монгол орчуулга, батлагдаагүй хувилбар (Google Docs)
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", fontWeight: "700", color: "#D8AE4A" }}>
                  Нээх{" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8"></path>
                  </svg>
                </span>
              </a>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Дүрмийн гол сэдвүүд
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Сэдэв бүр дээр дарж дэлгэрэнгүй уншина уу. Талбайд гарахаасаа өмнө заавал уншина уу.
            </p>
            <div className="topic-grid">
              <Link className="lift pop" href="/durem/safety" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.08)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path>
                  <path d="M4 19.5V21h16"></path>
                </svg>
                <span style={{ flex: "1", fontSize: "17px", fontWeight: "600", color: "#FFFFFF" }}>
                  Аюулгүй ажиллагааны үндсэн дүрэм
                  <span style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#8D919A", marginTop: "2px" }}>
                    Аюулгүйн үндсэн 4 дүрэм
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </Link>
              <Link className="lift pop" href="/durem/zevseg" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.08)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path>
                  <path d="M4 19.5V21h16"></path>
                </svg>
                <span style={{ flex: "1", fontSize: "17px", fontWeight: "600", color: "#FFFFFF" }}>
                  Зэвсгийн ангилал
                  <span style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#8D919A", marginTop: "2px" }}>
                    6 дивишн, харьцуулсан хүснэгт
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </Link>
              <Link className="lift pop" href="/durem/course-design" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.08)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path>
                  <path d="M4 19.5V21h16"></path>
                </svg>
                <span style={{ flex: "1", fontSize: "17px", fontWeight: "600", color: "#FFFFFF" }}>
                  Дасгалын зохиомж
                  <span style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#8D919A", marginTop: "2px" }}>
                    Дасгал зохиох 7 зарчим
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </Link>
              <Link className="lift pop" href="/durem/levels" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.08)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path>
                  <path d="M4 19.5V21h16"></path>
                </svg>
                <span style={{ flex: "1", fontSize: "17px", fontWeight: "600", color: "#FFFFFF" }}>
                  Тэмцээний түвшин
                  <span style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#8D919A", marginTop: "2px" }}>
                    Level I–V, шаардлагууд
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </Link>
              <Link className="lift pop" href="/durem/dq" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.08)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"></path>
                  <path d="M4 19.5V21h16"></path>
                </svg>
                <span style={{ flex: "1", fontSize: "17px", fontWeight: "600", color: "#FFFFFF" }}>
                  Тэмцээнээс хасах “DQ”
                  <span style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#8D919A", marginTop: "2px" }}>
                    Ямар тохиолдолд хасагддаг вэ
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </Link>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                Онооны систем: Comstock
              </h3>
              <p style={{ margin: "0", color: "#C3C6CD", fontSize: "16px", lineHeight: "1.7" }}>
                Нийт авсан оноог дасгал гүйцэтгэсэн хугацаанд хувааж{" "}
                <strong style={{ color: "#D8AE4A" }}>
                  hit factor
                </strong>
                -оор үнэлнэ. Тамирчид насаар Super Junior (16-аас доош), Junior (21-ээс доош), Senior (50+), Super Senior (60+), эмэгтэйчүүд Lady категорит өрсөлдөнө.
              </p>
            </div>
          </section>
          <section className="pop" style={{ marginTop: "88px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
              <h2 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                Дүрмийг сургалтаар эзэмш
              </h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "600", lineHeight: "1.55" }}>
                Course 1 сургалтаар аюулгүй ажиллагааны үндсэн дүрмийг инструктороос шууд суралцана.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/surgalt/course1" style={{ padding: "18px 26px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px" }}>
                Course 1
              </Link>
              <Link href="/surgalt" style={{ padding: "18px 26px", borderRadius: "16px", background: "rgba(11,12,14,.12)", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Бүх сургалт
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
