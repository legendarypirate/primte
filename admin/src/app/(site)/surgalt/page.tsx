import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CourseCatalog } from "@/components/web/CourseCards";

export const metadata: Metadata = { title: "Сургалт" };

export default function SurgaltPage() {
  return (
    <div data-page="surgalt">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "64vh", minHeight: "540px", maxHeight: "700px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/training.jpg" alt="Сургалтын үеэр буудаж буй тамирчид" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} priority />
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,12,14,.92) 0%, rgba(11,12,14,.65) 50%, rgba(11,12,14,.25) 100%)" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(11,12,14,1) 0%, rgba(11,12,14,0) 45%)" }}></div>
        <div className="hero-in" style={{ position: "relative", zIndex: "1", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "140px 20px 56px", display: "flex", flexDirection: "column", gap: "20px", boxSizing: "border-box" }}>
          <nav aria-label="Breadcrumb" style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#B5B8BF" }}>
            <Link className="navlink" href="/">
              Нүүр
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Сургалт
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(44px, 6vw, 80px)", lineHeight: "1", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Сургалт
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "640px" }}>
            Практик буудлагын спорт нь шинэ гишүүн бүрийг аюулгүй ажиллагааны сургалтад хамруулж, аюулгүй буудагч бэлтгэн тэмцээнд оролцуулдаг. Өөрийн түвшинд тохирох хөтөлбөрөө сонго.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              7 хөтөлбөр
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Мэргэжлийн инструктор
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Төгсөхөд гэрчилгээ
            </span>
          </div>
        </div>
      </section>
      {" "}
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section style={{ marginTop: "72px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "13px", fontWeight: "800", letterSpacing: ".1em", color: "#D8AE4A" }}>
                  ТАНЫ ЗАМ
                </span>
                <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em" }}>
                  Эхлэгчээс тамирчин хүртэл
                </h2>
              </div>
              <p style={{ margin: "0", maxWidth: "420px", color: "#A9ACB4", fontSize: "16px", lineHeight: "1.6" }}>
                Анх удаа бол туршилтын буудлагаас эхэл. Дараа нь гишүүнчлэлийн сургалтаар тэмцээнд оролцох эрхээ ав.
              </p>
            </div>
            <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
              <li className="lift pop" style={{ position: "relative", padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D8AE4A", color: "#0B0C0E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                    1
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".06em" }}>
                    ТУРШИЖ ҮЗЭХ
                  </span>
                </div>
                <Link href="/surgalt/trial" style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF", textDecoration: "underline", textDecorationColor: "rgba(216,174,74,.6)", textUnderlineOffset: "4px" }}>
                  Туршилтын буудлага
                </Link>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Инструктортой хамт эйрсофт буугаар анхны буудлагаа хий.
                </span>
              </li>
              <li className="lift pop" style={{ position: "relative", padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                    2
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".06em" }}>
                    ГИШҮҮН БОЛОХ
                  </span>
                </div>
                <Link href="/surgalt/course1" style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF", textDecoration: "underline", textDecorationColor: "rgba(216,174,74,.6)", textUnderlineOffset: "4px" }}>
                  Course 1
                </Link>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Аюулгүй ажиллагааны үндсэн сургалт. 18-аас дээш насны иргэд.
                </span>
              </li>
              <li className="lift pop" style={{ position: "relative", padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                    3
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".06em" }}>
                    ГҮНЗГИЙРҮҮЛЭХ
                  </span>
                </div>
                <Link href="/surgalt/course2" style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF", textDecoration: "underline", textDecorationColor: "rgba(216,174,74,.6)", textUnderlineOffset: "4px" }}>
                  Course 2
                </Link>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Анхан шатны сургалтаа төгссөн хүмүүст зориулсан дараагийн шат.
                </span>
              </li>
              <li className="lift pop" style={{ position: "relative", padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                    4
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".06em" }}>
                    АМЖИЛТАА АХИУЛАХ
                  </span>
                </div>
                <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                  Групп ба Мастер класс
                </span>
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "rgba(255,255,255,.08)", fontSize: "12px", fontWeight: "700", color: "#C9CBD1" }}>
                  Тун удахгүй
                </span>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Тэмцээнд оролцож буй тамирчдын ур чадварыг нэмэгдүүлэх.
                </span>
              </li>
            </ol>
          </section>
          <CourseCatalog />
          <section className="pop" style={{ marginTop: "88px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "620px" }}>
              <h2 className="rise" style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                Аль нь тохирохоо мэдэхгүй байна уу?
              </h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "600", lineHeight: "1.55" }}>
                Инструктортой холбогдоод таны туршлага, насанд тохирох хөтөлбөрийг сонгоорой.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <a href="tel:86110200" style={{ padding: "18px 26px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px" }}>
                Залгах: 8611-0200
              </a>
              <a href="mailto:info@IPSCAA.com" style={{ padding: "18px 26px", borderRadius: "16px", background: "rgba(11,12,14,.12)", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Имэйл бичих
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
