import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CountUp from "@/components/web/CountUp";

export const metadata: Metadata = { title: "Аюулгүй ажиллагааны үндсэн дүрэм" };

export default function SafetyPage() {
  return (
    <div data-page="durem/safety">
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
            <Link className="navlink" href="/durem">
              Спортын дүрэм
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Аюулгүй ажиллагааны үндсэн дүрэм
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Аюулгүй ажиллагааны үндсэн дүрэм
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Практик буудлагын спортын суурь: зэвсэгтэй аюулгүй, зөв харьцах 4 дүрэм.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              4 дүрэм
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Зөрчвөл DQ
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="detail-wrap">
            <div className="detail-main">
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Аюулгүйн үндсэн 4 дүрэм
                </h2>
                <div className="rule4-grid">
                  <div className="pop rule4" style={{ "--d": "0.0s" }}>
                    <div className="rule4-num">
                      №1
                    </div>
                    <div className="rule4-ic">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"></path>
                        <path d="M9 12l2 2 4-4"></path>
                      </svg>
                    </div>
                    <blockquote>
                      “Би зэвсэгтэй үргэлж цэнэгтэй мэт харьцана.”
                    </blockquote>
                    <p>
                      Зэвсгийг үргэлж цэнэгтэй байж магадгүй гэж бодож, урьдчилан шалгаж, аюулгүй байдлыг хангаж, болгоомжтой харьцах ёстой.
                    </p>
                  </div>
                  <div className="pop rule4" style={{ "--d": "0.08s" }}>
                    <div className="rule4-num">
                      №2
                    </div>
                    <div className="rule4-ic">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9"></circle>
                        <path d="M12 3v4M12 17v4M3 12h4M17 12h4"></path>
                        <circle cx="12" cy="12" r="2"></circle>
                      </svg>
                    </div>
                    <blockquote>
                      “Би буудахыг хүсээгүй зүгт зэвсгийн хошууг чиглүүлэхгүй.”
                    </blockquote>
                    <p>
                      Барьж байгаа зэвсгийнхээ хошууг хаашаа харж байгааг тогтмол хянаж, хаа хамаагүй зүг рүү санамсаргүй чиглүүлэхээс зайлсхийж, зөвхөн буудах зүгт чиглүүлнэ.
                    </p>
                  </div>
                  <div className="pop rule4" style={{ "--d": "0.16s" }}>
                    <div className="rule4-num">
                      №3
                    </div>
                    <div className="rule4-ic">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </div>
                    <blockquote>
                      “Би буудахын өмнө байны орчин тойрныг үргэлж хянана.”
                    </blockquote>
                    <p>
                      Буудлага үйлдэхээс өмнө байны орчин тойронд хүн, амьтан, байнаас бусад ямарваа зүйл байгаа эсэхийг урьдчилж хянах ёстой.
                    </p>
                  </div>
                  <div className="pop rule4" style={{ "--d": "0.24s" }}>
                    <div className="rule4-num">
                      №4
                    </div>
                    <div className="rule4-ic">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 11V6a2 2 0 0 0-4 0v5"></path>
                        <path d="M14 10V4a2 2 0 0 0-4 0v6"></path>
                        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-2a2 2 0 0 0-4 0"></path>
                      </svg>
                    </div>
                    <blockquote>
                      “Би буудлага үйлдэхээс бусад үед гохонд хуруу хүргэхгүй.”
                    </blockquote>
                    <p>
                      Зэвсгийг гартаа барьж байх үедээ буудах гээгүй бол гохонд хуруу хүргэхгүй байх ёстой.
                    </p>
                  </div>
                </div>
                <div className="pop" style={{ marginTop: "16px", display: "flex", gap: "14px", alignItems: "flex-start", padding: "20px 22px", borderRadius: "20px", background: "rgba(255,74,43,.08)", border: "1px solid rgba(255,74,43,.3)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF8A7A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                    <path d="M12 9v4M12 17h.01"></path>
                    <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path>
                  </svg>
                  <p style={{ margin: "0", color: "#F2D6D1", fontSize: "16px", lineHeight: "1.6" }}>
                    Аюулгүйн үндсэн 4 зарчмыг цаг ямагт биелүүлж байх ёстой. Эдгээр зарчмыг зөрчсөн тохиолдолд{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      шууд тэмцээнээс хасдаг
                    </strong>
                    .
                  </p>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  3000 удаа давтвал рефлекс болно
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px" }}>
                    <div style={{ flex: "none" }}>
                      <CountUp to={3000} style={{ fontFamily: "Montserrat, sans-serif", fontSize: "64px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1" }} />
                      <div style={{ fontSize: "14px", color: "#8D919A", marginTop: "4px" }}>
                        давталт
                      </div>
                    </div>
                    <p style={{ flex: "1 1 320px", margin: "0", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.7" }}>
                      Сэтгэл зүйн шинжлэх ухааны тодорхойлолтоор “Аливаа үйлдлийг 3000-аас доошгүй удаа давтвал рефлекс болж хувирдаг”. Иймд дээрх 4 зарчмыг биет байдлаар олон удаа давтах замаар зэвсэгтэй аюулгүй харьцах соёл, хэвшлийг эзэмших боломжтой.
                    </p>
                  </div>
                </div>
                <p style={{ margin: "20px 0 0", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Дан ганц тэмцээн ч гэлтгүй, амьдрал дээр аливаа хүн ямар ч тохиолдолд дээрх зарчмыг баримталж сурснаар санамсар болгоомжгүйгээс үүдэн гардаг “сум алдах” аюулаас зайлсхийж чадна.
                </p>
              </section>
            </div>
            <aside className="detail-aside">
              <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "18px", fontWeight: "700", color: "#FFFFFF", marginBottom: "14px" }}>
                Спортын дүрэм
              </div>
              <nav aria-label="Спортын дүрэм" style={{ borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
                <Link href="/durem/safety" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "700", color: "#D8AE4A" }}>
                  Аюулгүй ажиллагааны үндсэн дүрэм
                </Link>
                <Link href="/durem/zevseg" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "500", color: "#D3D5DA" }}>
                  Зэвсгийн ангилал
                </Link>
                <Link href="/durem/course-design" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "500", color: "#D3D5DA" }}>
                  Дасгалын зохиомж
                </Link>
                <Link href="/durem/levels" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "500", color: "#D3D5DA" }}>
                  Тэмцээний түвшин
                </Link>
                <Link href="/durem/dq" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "500", color: "#D3D5DA" }}>
                  Тэмцээнээс хасах “DQ”
                </Link>
              </nav>
            </aside>
          </div>
          <section style={{ marginTop: "64px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link className="btn-g" href="/durem/zevseg" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Зэвсгийн ангилал
              </Link>
              <Link className="btn-g" href="/durem/course-design" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Дасгалын зохиомж
              </Link>
              <Link className="btn-g" href="/durem/levels" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Тэмцээний түвшин
              </Link>
              <Link className="btn-g" href="/durem/dq" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Тэмцээнээс хасах “DQ”
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
