import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CopyButton from "@/components/web/CopyButton";

export const metadata: Metadata = { title: "Course 2" };

export default function Course2Page() {
  return (
    <div data-page="surgalt/course2">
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
            <Link className="navlink" href="/surgalt">
              Сургалт
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Course 2
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Гишүүнчлэлийн сургалт (Course 2)
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Анхан дунд шатны сургалт. Төгссөнөөр Прайм клубын суралцагч гишүүн болж, клубын тэмцээнд оролцоно.
          </p>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="pop keyfacts" style={{ marginTop: "40px" }}>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Төлбөр
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                370,000₮
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Үргэлжлэх хугацаа
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                2–3 өдөр, 8–9 цаг
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Анги дүүргэлт
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                4–6 суралцагч
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Шаардлага
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                Course 1 төгссөн
              </div>
            </div>
          </div>
          <div className="detail-wrap">
            <div className="detail-main">
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Сургалтын тухай
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  <strong style={{ color: "#FFFFFF" }}>
                    Гишүүнчлэлийн анхан дунд шатны сургалт.
                  </strong>
                  {" "}IPSC Action Air Handgun. МПБХ-ны албан ёсоор баталгаажсан сургагч багш нар удирдан явуулна.
                </p>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Хамрах хүрээ: гишүүнчлэлийн анхан шатны сургалт (Course 1) төгссөн, эсвэл практик буудлагын спортын бусад төрлийн сургалтад хамрагдсан байх.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Цагийн хуваарь
                </h2>
                <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Сургалтын хувилбар
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          3 өдрийн анги
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          2 өдрийн анги
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Нэг удаагийн оролт
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          3 цаг
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          4 цаг
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Сургалтын өдөр
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          3 өдөр
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          2 өдөр
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Үндсэн өдрүүд
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Даваа, Лхагва, Баасан
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Бямба, Ням
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Үндсэн цагууд
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          19:00–22:00
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          18:00–22:00
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Сургалтын нийт цаг
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          9 цаг
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          8 цаг
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#8D919A" }}>
                  Жич: 4 ба түүнээс дээш суралцагчийн хүсэлтээр үндсэн цагаас өөр цагийн хуваарьт анги үүсгэх боломжтой.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Хувийн хэрэгсэл
                </h2>
                <div className="pop" style={{ padding: "26px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 8v5M12 16h.01"></path>
                    </svg>
                    <p style={{ margin: "0", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.7" }}>
                      Энэ сургалт нь клубын гишүүнээр элсэж, цаашид үргэлжлүүлэн хичээллэх хүмүүст зориулагдсан тул{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        өөрийн хувийн хэрэгсэлтэйгээр
                      </strong>
                      {" "}хамрагдана. Түрээсийн хэрэгсэл ашиглах боломжгүй.
                    </p>
                  </div>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Бүрдүүлэх бичиг баримт
                </h2>
                <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Баримт бичиг
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Тайлбар
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Гишүүнчлэлийн анкет, аюулгүй ажиллагааны баталгаа
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Сургалтад ирэхдээ бөглөж, гарын үсэг зурна
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Цусны бүлэг тодорхойлсон хуудас
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          ABO (RH) цусны бүлгийн тодорхойлолтыг эмнэлгээс авч, файлаар илгээх ба эх хувиар өгнө
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Галт зэвсэг ашиглахад харшлах өвчингүйг тодорхойлох хуудас
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Харьяа дүүргийн эмнэлэгт А-33 маягтын дагуу үзлэгт хамрагдаж, файлаар илгээх ба эх хувиар өгнө
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: "15px", color: "#C3C6CD" }}>
                  <a href="mailto:registration@prime.mn" style={{ color: "#D8AE4A", fontWeight: "700" }}>
                    registration@prime.mn
                  </a>
                  {" "}хаягаар илгээнэ.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Бүртгэл ба торгууль
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <h3 style={{ margin: "0 0 10px", fontFamily: "Montserrat, sans-serif", fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                    Төлбөрийн буцаалт (торгууль)
                  </h3>
                  <p style={{ margin: "0", color: "#C3C6CD", fontSize: "15px", lineHeight: "1.7" }}>
                    Сургалтын бүртгэл хариуцсан ажилтан утсаар холбогдож хичээлийн огноог баталгаажуулна. Баталгаажсан суралцагч сургалтад хамрагдаж чадахгүй тухайгаа{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      24–48 цагийн өмнө
                    </strong>
                    {" "}мэдэгдвэл{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      10%
                    </strong>
                    , сургалт эхлэхээс{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      24 цаг хүрэхгүй хугацааны өмнө
                    </strong>
                    {" "}мэдэгдвэл{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      20%
                    </strong>
                    {" "}торгууль ноогдуулна.
                  </p>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Төгссөнөөр
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Прайм практик буудлагын клубын суралцагч гишүүнээр элсэж, сард 3 удаа болдог Ням гарагийн 1-р түвшний тэмцээнд оролцож, чансааны оноо тооцогдож эхэлнэ. Дараа нь заавал хамрагдах сургалт байхгүй; хүсвэл эрчимжүүлсэн болон клубын бусад сургалтад хамрагдаж болно.
                </p>
                <div className="pop" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", padding: "20px 24px", borderRadius: "20px", background: "rgba(216,174,74,.12)", border: "1px solid rgba(216,174,74,.3)" }}>
                  <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "26px", fontWeight: "800", color: "#D8AE4A" }}>
                    650,000₮
                  </span>
                  <span style={{ color: "#E8E9EC", fontSize: "15px", lineHeight: "1.5" }}>
                    <strong>
                      Хөнгөлөлт:
                    </strong>
                    {" "}Course 1, Course 2 хоёр шатанд хамтад нь бүртгэлээ баталгаажуулбал.
                  </span>
                </div>
              </section>
            </div>
            <aside className="detail-aside">
              <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: "14px", color: "#8D919A" }}>
                  Course 2
                </div>
                <div style={{ margin: "6px 0 4px", fontFamily: "Montserrat, sans-serif", fontSize: "34px", fontWeight: "800", color: "#FFFFFF" }}>
                  370,000₮
                </div>
                <div style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55", marginBottom: "20px" }}>
                  Өөрийн хэрэгсэлтэй хамрагдана
                </div>
                <button type="button" className="btn-y" data-register="c2" style={{ width: "100%", minHeight: "54px", border: "0", cursor: "pointer", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "800", fontSize: "16px", fontFamily: "Inter, sans-serif" }}>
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
                      Утасны дугаар, course2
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
