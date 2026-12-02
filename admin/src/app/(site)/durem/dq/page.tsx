import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Тэмцээнээс хасах DQ" };

export default function DqPage() {
  return (
    <div data-page="durem/dq">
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
              Тэмцээнээс хасах “DQ”
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Тэмцээнээс хасах “DQ”
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Аюулгүйн дүрмийг зөрчвөл торгууль биш, шууд хасалт. Яагаад, ямар тохиолдолд?
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Дүрэм №1–4
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Safety First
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
                  Яагаад шууд хасдаг вэ?
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Практик буудлагын спортын үндсэн зорилго нь “зэвсэгтэй аюулгүй, зөв харьцаж сурах соёлыг түгээх” тул тэмцээний явцад аюулгүйн үндсэн 4 дүрэм болон бусад журам, зааврыг зөрчвөл шууд хасдаг. Бусад спортод торгууль өгөх нь түгээмэл бол практик буудлага нь тэмцээнээс шууд хасдагаараа илүү хатуу, чанд дүрэмтэй.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      Зогсооно
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      Дасгалыг дундаас нь зогсооно
                    </div>
                  </div>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      0 оноо
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      Цуглуулсан бүх оноо хүчингүй
                    </div>
                  </div>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      Хориглоно
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      Тэмцээний туршид дахиж буудахыг
                    </div>
                  </div>
                </div>
                <p style={{ margin: "20px 0 0", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Аюулгүйн үндсэн 4 дүрмээс гадна тэмцээний нийтлэг зааварчилгааг зөрчвөл мөн тэмцээнээс хасдаг.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  DQ-д хүргэдэг тохиолдлууд
                </h2>
                <div className="dq-grid">
                  <div className="pop dq-case" style={{ "--d": "0.0s" }}>
                    <div className="dq-head">
                      <span className="dq-x" aria-hidden="true">
                        DQ
                      </span>
                      <h3>
                        Сум алдах
                      </h3>
                    </div>
                    <p>
                      Буудах ёсгүй үед санамсаргүй буудах. Мөн дайз солих, шилжилт хөдөлгөөн хийх үед хуруу гохон дээр эсвэл гохны хүрээн дотор байх.
                    </p>
                    <div className="dq-rule">
                      <span>
                        Дүрэм №4
                      </span>
                      “Би буудлага үйлдэхээс бусад үед гохонд хуруу хүргэхгүй.”
                    </div>
                    <p className="dq-note">
                      Хэрэв хуруу гохон дээр байгаагүй бол ийм алдаа гарахгүй байсан гэдэгт 100% итгэлтэй байж болно. Буу хэзээ ч өөрөө бууддаггүй.
                    </p>
                  </div>
                  <div className="pop dq-case" style={{ "--d": "0.08s" }}>
                    <div className="dq-head">
                      <span className="dq-x" aria-hidden="true">
                        DQ
                      </span>
                      <h3>
                        Хошуу буруу зүг рүү
                      </h3>
                    </div>
                    <p>
                      Зэвсэгтэйгээ эргэх, зэвсгээ бариад гүйх үед хошуу бай байгаа зүг рүү биш, өөр тийш хандах.
                    </p>
                    <div className="dq-rule">
                      <span>
                        Дүрэм №2
                      </span>
                      “Би буудахыг хүсээгүй зүгт зэвсгийн хошууг чиглүүлэхгүй.”
                    </div>
                    <p className="dq-note">
                      Энэ бол ноцтой алдаанд тооцогдох бөгөөд тэмцээнээс гарцаагүй хасагдах нөхцөл.
                    </p>
                  </div>
                  <div className="pop dq-case" style={{ "--d": "0.16s" }}>
                    <div className="dq-head">
                      <span className="dq-x" aria-hidden="true">
                        DQ
                      </span>
                      <h3>
                        Зэвсэг унагах, буруу цэнэглэх
                      </h3>
                    </div>
                    <p>
                      Зэвсгээ алдаж унагах, эсвэл буруу цэнэглэх.
                    </p>
                    <div className="dq-rule">
                      <span>
                        Дүрэм №1
                      </span>
                      “Би зэвсэгтэй үргэлж цэнэгтэй мэт харьцана.”
                    </div>
                    <p className="dq-note">
                      Хутга барихдаа гараа зүсчих вий гэж болгоомжилдог мөртлөө хутганаас ч илүү анхаарал шаардах зэвсэгтэй харьцахдаа яагаад хайхрамжгүй байж болох билээ?
                    </p>
                  </div>
                  <div className="pop dq-case" style={{ "--d": "0.24s" }}>
                    <div className="dq-head">
                      <span className="dq-x" aria-hidden="true">
                        DQ
                      </span>
                      <h3>
                        Дээрх бүх тохиолдолд
                      </h3>
                    </div>
                    <p>
                      Тамирчин байны орчин тойрныг үнэхээр хянасан бол хүмүүс, үзэгчид, шүүгчид, бусад тамирчид байгааг ухамсарлах байсан.
                    </p>
                    <div className="dq-rule">
                      <span>
                        Дүрэм №3
                      </span>
                      “Би буудахын өмнө байны орчин тойрныг үргэлж хянана.”
                    </div>
                    <p className="dq-note">
                      Өөрөөр хэлбэл нэг алдаа гаргахад 2–3 дүрэм зэрэг зөрчигддөг.
                    </p>
                  </div>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Шийтгэл биш, дахин боломж
                </h2>
                <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                    Тэмцээнд оролцохоосоо өмнө хангалттай бэлтгэл хийж, аюулгүйн дүрмийг ягштал баримталж хэвшсэн байх ёстой тамирчин алдаа гаргаж байгаа нь дүрмээ гүйцэд сураагүй, бэлтгэл нь гүйцээгүй, “ногоон”-оороо байгааг илтгэнэ. Тэмцээнээс хасах нь түүнд эргэн бодох, дахин бясалгах, давтан суралцах хугацаа олгож байгаа хэрэг.
                  </p>
                  <div style={{ marginTop: "8px", fontFamily: "Montserrat, sans-serif", fontSize: "34px", fontWeight: "800", color: "#D8AE4A" }}>
                    Safety First
                  </div>
                </div>
              </section>
            </div>
            <aside className="detail-aside">
              <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "18px", fontWeight: "700", color: "#FFFFFF", marginBottom: "14px" }}>
                Спортын дүрэм
              </div>
              <nav aria-label="Спортын дүрэм" style={{ borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
                <Link href="/durem/safety" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "500", color: "#D3D5DA" }}>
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
                <Link href="/durem/dq" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "700", color: "#D8AE4A" }}>
                  Тэмцээнээс хасах “DQ”
                </Link>
              </nav>
            </aside>
          </div>
          <section style={{ marginTop: "64px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link className="btn-g" href="/durem/safety" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Аюулгүй ажиллагааны үндсэн дүрэм
              </Link>
              <Link className="btn-g" href="/durem/zevseg" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Зэвсгийн ангилал
              </Link>
              <Link className="btn-g" href="/durem/course-design" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Дасгалын зохиомж
              </Link>
              <Link className="btn-g" href="/durem/levels" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Тэмцээний түвшин
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
