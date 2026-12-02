import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Тэмцээн" };

export default function MatchesPage() {
  return (
    <div data-page="temtseen">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "56vh", minHeight: "480px", maxHeight: "620px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/competition.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 35%" }} priority />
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
              Тэмцээн
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Тэмцээн
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            IPSC Action Air клубын тэмцээн долоо хоног бүр. Course 2 төгссөн тамирчид Ням гарагийн 1-р түвшний тэмцээнд оролцож чансааны оноо цуглуулна.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Ням гараг бүр
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Level I–III
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Чансааны оноо
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section style={{ marginTop: "64px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Тэмцээний түвшин
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Клуб долоо хоног бүрийн амралтын өдрүүдэд тэмцээн зохион байгуулдаг. Гишүүд эдгээр тэмцээнд нэмэлт хураамжгүй оролцоно.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
              <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ display: "inline-flex", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  Level I
                </span>
                <h3 style={{ margin: "16px 0 6px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                  Клуб доторх тэмцээн
                </h3>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#E8E9EC", marginBottom: "10px" }}>
                  Ням гарагт, сард 3 удаа
                </div>
                <p style={{ margin: "0", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.6" }}>
                  Course 2 төгссөн суралцагч болон үндсэн гишүүд. Чансааны оноо тооцогдоно.
                </p>
              </div>
              <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ display: "inline-flex", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  Level II
                </span>
                <h3 style={{ margin: "16px 0 6px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                  Дотоодын, клуб хоорондох
                </h3>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#E8E9EC", marginBottom: "10px" }}>
                  Сард 1 удаа
                </div>
                <p style={{ margin: "0", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.6" }}>
                  Суралцагч гишүүд Range Assistant хийж 10 оноо авах боломжтой.
                </p>
              </div>
              <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ display: "inline-flex", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  Level III–V
                </span>
                <h3 style={{ margin: "16px 0 6px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                  Олон улс, бүс нутаг, дэлхий
                </h3>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#E8E9EC", marginBottom: "10px" }}>
                  IPSC-ийн календарийн дагуу
                </div>
                <p style={{ margin: "0", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.6" }}>
                  Үндсэн гишүүд эх орноо төлөөлөн оролцоно.
                </p>
              </div>
              <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ display: "inline-flex", padding: "7px 12px", borderRadius: "999px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", fontSize: "13px", fontWeight: "800" }}>
                  Practice
                </span>
                <h3 style={{ margin: "16px 0 6px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                  Бэлтгэл тэмцээн
                </h3>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#E8E9EC", marginBottom: "10px" }}>
                  Хичээлийн бус цагаар
                </div>
                <p style={{ margin: "0", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.6" }}>
                  Жуниор болон шинэ тамирчдад тэмцээний орчинд дасах боломж.
                </p>
              </div>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Тэмцээний хуваарь, үр дүн
            </h2>
            <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
                <span style={{ width: "56px", height: "56px", flex: "none", borderRadius: "18px", background: "rgba(216,174,74,.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="17" rx="3"></rect>
                    <path d="M3 9h18M8 2v4M16 2v4"></path>
                  </svg>
                </span>
                <div style={{ flex: "1 1 300px" }}>
                  <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                    Удахгүй нийтлэгдэнэ
                  </div>
                  <div style={{ marginTop: "4px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.55" }}>
                    Ойрын тэмцээний огноо, бүртгэлийн мэдээллийг утсаар лавлана уу.
                  </div>
                </div>
                <a className="btn-y" href="tel:86110200" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                  8611-0200
                </a>
              </div>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Аюулгүй ажиллагаа хамгийн түрүүнд
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Тэмцээний үеэр аюулгүй ажиллагааны дүрэм зөрчвөл тамирчин тэмцээнээс хасагдана (DQ). Тэмцээнд оролцохоос өмнө спортын дүрэмтэй танилцана уу.
            </p>
            <Link className="btn-g" href="/durem" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "16px", background: "rgba(255,255,255,.08)", color: "#FFFFFF", fontWeight: "600", fontSize: "16px" }}>
              Спортын дүрэм
            </Link>
          </section>
          <section className="pop" style={{ marginTop: "88px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
              <h2 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                Тэмцээнд оролцох эрх авах
              </h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "600", lineHeight: "1.55" }}>
                Course 1 болон Course 2 сургалтыг төгссөнөөр Ням гарагийн 1-р түвшний тэмцээнд оролцох эрх нээгдэнэ.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/gishuunchlel" style={{ padding: "18px 26px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px" }}>
                Гишүүнчлэл
              </Link>
              <Link href="/surgalt" style={{ padding: "18px 26px", borderRadius: "16px", background: "rgba(11,12,14,.12)", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Сургалтууд
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
