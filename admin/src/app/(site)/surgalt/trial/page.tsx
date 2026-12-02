import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CopyButton from "@/components/web/CopyButton";

export const metadata: Metadata = { title: "Туршилтын буудлага" };

export default function TrialPage() {
  return (
    <div data-page="surgalt/trial">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "56vh", minHeight: "480px", maxHeight: "620px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/trial.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 50%" }} priority />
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
            <Link className="navlink" href="/surgalt">
              Сургалт
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Туршилтын буудлага
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Туршилтын буудлага
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Анх удаа бол эндээс эхэл. Инструктортой хамт эйрсофт гар буу эсвэл карабинаар буудна.
          </p>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="pop keyfacts" style={{ marginTop: "40px" }}>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Үнэ
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                100,000₮-с
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Сум
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                100 ширхэг
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Хугацаа
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                30–60 минут
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Нас
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                12+
              </div>
            </div>
          </div>
          <div className="detail-wrap">
            <div className="detail-main">
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Тайлбар
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Монголын Практик Буудлагын Холбооны мэргэжлийн инструктор багшийн зааварчилгаагаар{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    100 ширхэг 6 мм-ийн үрлэн сумтай
                  </strong>
                  {" "}эйрсофт хийн гар буу болон эйрсофт карабинаар туршилтын буудалт хийнэ.
                </p>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Хамрах хүрээ: зохих журмын дагуу туршилтын буудлага хийх хүсэлтэй{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    12-оос дээш насны хүн бүрт
                  </strong>
                  {" "}нээлттэй.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Үнэ тариф
                </h2>
                <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Бууны төрөл
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Үнэ (1 хүн)
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Нэмэлт дайз
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Хийн гар буу (GBB)
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          100,000₮
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          20,000₮
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Карабин (GBB)
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          150,000₮
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          20,000₮
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Буудалт үргэлжлэх хугацаа
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      30 мин
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      1 хүн
                    </div>
                  </div>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      40 мин
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      2 хүн
                    </div>
                  </div>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      50 мин
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      3 хүн
                    </div>
                  </div>
                  <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                      60 мин
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                      4 хүн
                    </div>
                  </div>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#8D919A" }}>
                  *Үүнээс олон хүнтэй групп байгууллагын танилцах сургалтад хамрагдана.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Захиалга
                </h2>
                <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 7v5l3 2"></path>
                    </svg>
                    <p style={{ margin: "0", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.7" }}>
                      Буудалт хийх товлосон цагаас{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        24 цагийн өмнө
                      </strong>
                      {" "}бүртгэлээ баталгаажуулсан байх шаардлагатай.{" "}
                      <a href="tel:90880200" style={{ color: "#D8AE4A", fontWeight: "700" }}>
                        9088-0200
                      </a>
                      {" "}утсаар холбогдоно уу.
                    </p>
                  </div>
                </div>
              </section>
            </div>
            <aside className="detail-aside">
              <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: "14px", color: "#8D919A" }}>
                  Хийн гар буу (GBB)
                </div>
                <div style={{ margin: "6px 0 4px", fontFamily: "Montserrat, sans-serif", fontSize: "34px", fontWeight: "800", color: "#FFFFFF" }}>
                  100,000₮
                </div>
                <div style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55", marginBottom: "20px" }}>
                  Карабин 150,000₮. Нэмэлт дайз 20,000₮
                </div>
                <button type="button" className="btn-y" data-register="trial" style={{ width: "100%", minHeight: "54px", border: "0", cursor: "pointer", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "800", fontSize: "16px", fontFamily: "Inter, sans-serif" }}>
                  Бүртгүүлэх
                </button>
                {" "}
                <a className="btn-g" href="tel:90880200" style={{ marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "50px", borderRadius: "16px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "15px" }}>
                  Утас: 9088-0200
                </a>
              </div>
              <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <h3 style={{ margin: "0 0 16px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                  Төлбөр төлөх данс
                </h3>
                <dl className="bank">
                  <div>
                    <dt>
                      Банк
                    </dt>
                    <dd>
                      Худалдаа хөгжлийн банк
                    </dd>
                  </div>
                  <div>
                    <dt>
                      Дансны дугаар
                    </dt>
                    <dd className="acct">
                      800056500{" "}
                      <CopyButton value="800056500" />
                    </dd>
                  </div>
                  <div>
                    <dt>
                      IBAN
                    </dt>
                    <dd>
                      40000 4000 8000 56500
                    </dd>
                  </div>
                  <div>
                    <dt>
                      Данс эзэмшигч
                    </dt>
                    <dd>
                      Прайм Буудлагын Академи
                    </dd>
                  </div>
                  <div>
                    <dt>
                      Гүйлгээний утга
                    </dt>
                    <dd className="ref">
                      Утасны дугаар, trial
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
