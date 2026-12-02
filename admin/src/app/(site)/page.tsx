import Link from "next/link";
import Image from "next/image";
import HeroSlides from "@/components/web/HeroSlides";
import { HomeCourses } from "@/components/web/CourseCards";

export default function HomePage() {
  return (
    <div data-page="home">
      <section id="top" style={{ position: "relative", overflow: "hidden", width: "100%", height: "100vh", minHeight: "760px", maxHeight: "1000px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <HeroSlides />
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,12,14,.92) 0%, rgba(11,12,14,.70) 45%, rgba(11,12,14,.15) 100%)" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(11,12,14,.85) 0%, rgba(11,12,14,0) 40%)" }}></div>
        <div className="hero-in" style={{ position: "relative", zIndex: "1", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "140px 20px clamp(40px, 6vw, 80px)", display: "flex", flexDirection: "column", gap: "28px", boxSizing: "border-box" }}>
          <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 14px", borderRadius: "999px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(216,174,74,.35)", color: "#D8AE4A", fontSize: "13px", fontWeight: "700", letterSpacing: ".06em" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#D8AE4A" }}></span>
            IPSC ACTION AIR MONGOLIA{" "}
          </span>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(42px, 6vw, 84px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF", maxWidth: "760px" }}>
            Хурд. Хүч.{" "}
            <span style={{ color: "#D8AE4A" }}>
              Цэц.
            </span>
          </h1>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#D3D5DA", maxWidth: "520px" }}>
            Практик буудлагын спортын «Прайм» клуб. Мэргэжлийн багшийн удирдлагатай, аюулгүй орчинд эхнээсээ тэмцээний түвшин хүртэл.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a className="btn-y" href="#" data-register="trial" style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "18px 28px", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
              Туршилтын буудлага захиалах{" "}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
            </a>
            <a className="btn-g" href="#programs" style={{ display: "inline-flex", alignItems: "center", padding: "18px 26px", borderRadius: "16px", background: "rgba(255,255,255,.10)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.18)", color: "#FFFFFF", fontWeight: "600", fontSize: "16px" }}>
              Хөтөлбөр үзэх
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px", marginTop: "24px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <div style={{ padding: "16px 20px", borderRadius: "20px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,.10)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "24px", fontWeight: "700", color: "#FFFFFF" }}>
                  2019
                </div>
                <div style={{ fontSize: "14px", color: "#B5B8BF" }}>
                  Байгуулагдсан
                </div>
              </div>
              <div style={{ padding: "16px 20px", borderRadius: "20px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,.10)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "24px", fontWeight: "700", color: "#FFFFFF" }}>
                  Ням бүр
                </div>
                <div style={{ fontSize: "14px", color: "#B5B8BF" }}>
                  Клубын тэмцээн
                </div>
              </div>
              <div style={{ padding: "16px 20px", borderRadius: "20px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,.10)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "24px", fontWeight: "700", color: "#FFFFFF" }}>
                  6мм
                </div>
                <div style={{ fontSize: "14px", color: "#B5B8BF" }}>
                  Action Air буу
                </div>
              </div>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 16px", borderRadius: "14px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", fontSize: "14px", fontWeight: "600", color: "#E8E9EC" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path>
                <circle cx="12" cy="10" r="2.5"></circle>
              </svg>
              Урбанек төв, Сүхбаатар дүүрэг
            </span>
          </div>
        </div>
      </section>
      {" "}
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section id="about" style={{ marginTop: "96px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "32px" }}>
              <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em" }}>
                Клубт юу хийх вэ
              </h2>
              <p style={{ margin: "0", maxWidth: "420px", color: "#A9ACB4", fontSize: "16px", lineHeight: "1.6" }}>
                Гурван замаас сонгоод эхэл. Анх удаа бол туршилтын буудлагаас эхлэхийг зөвлөж байна.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <Link id="membership" className="lift pop" href="/gishuunchlel" style={{ display: "flex", flexDirection: "column", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden", color: "#E8E9EC" }}>
                <div style={{ height: "220px", background: "#1E2026", overflow: "hidden" }}>
                  <Image src="/images/membership.jpg" alt="" width={800} height={520} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                      Гишүүнчлэл
                    </h3>
                    <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8"></path>
                      </svg>
                    </span>
                  </div>
                  <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.6" }}>
                    Клубын гишүүн болж, тогтмол бэлтгэл, тэмцээнд оролцох эрхтэй бол.
                  </p>
                </div>
              </Link>
              <Link className="lift pop" href="/surgalt" style={{ display: "flex", flexDirection: "column", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden", color: "#E8E9EC" }}>
                <div style={{ height: "220px", background: "#1E2026", overflow: "hidden" }}>
                  <Image src="/images/training.jpg" alt="" width={800} height={520} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                      Сургалт
                    </h3>
                    <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8"></path>
                      </svg>
                    </span>
                  </div>
                  <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.6" }}>
                    Туршилтын буудлага, Course 1, Course 2, жуниор хөтөлбөр.
                  </p>
                </div>
              </Link>
              <Link className="lift pop" href="/temtseen" style={{ display: "flex", flexDirection: "column", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden", color: "#E8E9EC" }}>
                <div style={{ height: "220px", background: "#1E2026", overflow: "hidden" }}>
                  <Image src="/images/competition.jpg" alt="" width={800} height={520} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                      Тэмцээн
                    </h3>
                    <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8"></path>
                      </svg>
                    </span>
                  </div>
                  <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.6" }}>
                    Ням гараг бүр клубын тэмцээн. Level I-ээс олон улсын түвшин хүртэл.
                  </p>
                </div>
              </Link>
            </div>
          </section>
          <HomeCourses />
          <section id="events" className="pop" style={{ marginTop: "96px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
              <div style={{ width: "112px", height: "112px", borderRadius: "24px", background: "#0B0C0E", color: "#D8AE4A", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800" }}>
                  НЯМ
                </span>
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".06em" }}>
                  ГАРАГ БҮР
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "13px", fontWeight: "800", letterSpacing: ".1em" }}>
                  КЛУБЫН ТЭМЦЭЭН
                </span>
                <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                  Level I клубын тэмцээн
                </h2>
                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                  Урбанек төв · Сард 3 удаа · Course 2 төгссөн гишүүд
                </span>
              </div>
            </div>
            <Link href="/temtseen" style={{ padding: "18px 28px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px" }}>
              Дэлгэрэнгүй
            </Link>
          </section>
          <section id="rules" style={{ marginTop: "96px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "28px" }}>
              <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em" }}>
                Спортын дүрэм
              </h2>
              <Link className="btn-g" href="/durem" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Бүх дүрэм
              </Link>
            </div>
            <div className="rule-cards">
              <Link className="lift pop rule-card" href="/durem/safety">
                <span className="rc-n">
                  1
                </span>
                <span className="rc-t">
                  Аюулгүй ажиллагааны үндсэн дүрэм
                </span>
                <span className="rc-go" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
              </Link>
              <Link className="lift pop rule-card" href="/durem/zevseg">
                <span className="rc-n">
                  2
                </span>
                <span className="rc-t">
                  Зэвсгийн ангилал
                </span>
                <span className="rc-go" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
              </Link>
              <Link className="lift pop rule-card" href="/durem/course-design">
                <span className="rc-n">
                  3
                </span>
                <span className="rc-t">
                  Дасгалын зохиомж
                </span>
                <span className="rc-go" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
              </Link>
              <Link className="lift pop rule-card" href="/durem/levels">
                <span className="rc-n">
                  4
                </span>
                <span className="rc-t">
                  Тэмцээний түвшин
                </span>
                <span className="rc-go" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
              </Link>
              <Link className="lift pop rule-card" href="/durem/dq">
                <span className="rc-n">
                  5
                </span>
                <span className="rc-t">
                  Тэмцээнээс хасах “DQ”
                </span>
                <span className="rc-go" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
              </Link>
            </div>
          </section>
          <section id="trial" className="pop" style={{ marginTop: "96px", borderRadius: "32px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", padding: "clamp(32px, 5vw, 72px)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
            <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(30px, 4vw, 52px)", fontWeight: "800", color: "#FFFFFF", letterSpacing: "-.02em", maxWidth: "760px", lineHeight: "1.1" }}>
              Анхны буудлагаа{" "}
              <span style={{ color: "#D8AE4A" }}>
                өнөөдөр
              </span>
              {" "}захиал
            </h2>
            <p style={{ margin: "0", color: "#A9ACB4", fontSize: "18px", maxWidth: "540px", lineHeight: "1.6" }}>
              Инструктортой хамт 100 ширхэг сумаар эйрсофт гар буу эсвэл карабинаар буудна. 12-оос дээш насны хүн бүрт, туршлага шаардлагагүй.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "8px" }}>
              <a className="btn-y" href="#" data-register="trial" style={{ padding: "18px 30px", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Цаг захиалах
              </a>
              <a className="btn-g" href="tel:86110200" style={{ padding: "18px 28px", borderRadius: "16px", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", color: "#E8E9EC", fontWeight: "600", fontSize: "16px" }}>
                Залгах: 8611-0200
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
