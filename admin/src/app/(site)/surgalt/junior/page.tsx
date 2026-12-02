import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CopyButton from "@/components/web/CopyButton";

export const metadata: Metadata = { title: "Жуниор хөтөлбөр" };

export default function JuniorPage() {
  return (
    <div data-page="surgalt/junior">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "56vh", minHeight: "480px", maxHeight: "620px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/junior.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 50%" }} priority />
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
              Жуниор
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Жуниор хөтөлбөр
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Хүүхдэд зориулсан практик буудлагын спортын хийн бууны цогц хөтөлбөр: аюулгүй ажиллагаа, төвлөрөл, хариуцлага.
          </p>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="pop keyfacts" style={{ marginTop: "40px" }}>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Нас
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                12–18
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Төлбөр
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                750,000₮ / 3 сар
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Хичээл
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                Сард 12 цаг
              </div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: "13px", color: "#8D919A" }}>
                Бүртгүүлэгч
              </div>
              <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.25" }}>
                Эцэг эх / асран хамгаалагч
              </div>
            </div>
          </div>
          <div className="detail-wrap">
            <div className="detail-main">
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Хөтөлбөрийн тухай
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Жуниор хөтөлбөр нь зөвхөн хүүхдэд зориулсан практик буудлагын спортын хийн бууны төрлийн цогц хөтөлбөр юм. Хүүхдийг спортод сонирхолтой болгож, буудлагын аюулгүй ажиллагаа, зэвсэгтэй харьцах мэдлэг олгон, тогтмол хичээллэж тэмцээнд оролцох аюулгүй буудагч бэлтгэнэ.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Эзэмших чадварууд
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Эйрсофт спорт-сургалтын хэрэгслээр галт зэвсэгтэй харьцах анхан шатны ажиллагааг аюулгүй сурна.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Анхаарал болгоомж нэмэгдэж, богино хугацаанд шийдвэр гаргаж, алдаагүй гүйцэтгэхэд суралцана.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Орчноос өөрийгөө тусгаарлан төвлөрөх, сэтгэл зүй болон хариу үйлдлээ хянах чадвартай болж, хариуцлага нэмэгдэнэ.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Идэвхтэй хөдөлгөөн хийж, гар утасгүй орчинд амьд харилцаанд орно.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Бусдад туслах, бусдаар туслуулах, хариуцлага хүлээх, алдаагаа хүлээн зөвшөөрөх чадвартай болно.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Тамирчны ёс зүйд суралцаж, бусдын орон зай, цаг хугацааг хүндэтгэнэ.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Дүрэм журмын талаар ойлголттой болж, өөрийгөө илэрхийлэх, тайлбар өгөх, асуудлыг хэлэлцэх чадварт суралцана.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Хийн гар буу төдийгүй бусад төрлүүдээр хичээллэх суурь техниктэй болно.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Тэмцээнд оролцох эрх нээгдэж, цаашлаад үндэсний шигшээ багийн тамирчин болох боломжтой.
                      </span>
                    </li>
                  </ul>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Сургалтын түвшин
                </h2>
                <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Үйл ажиллагаа
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Level 1 student
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Level 2 student
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Level 3 student
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Төлбөр
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          3 сараар 750,000₮
                          <br />
                          Нэмэлт сар 250,000₮
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          3 сараар 750,000₮
                          <br />
                          Нэмэлт сар 250,000₮
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Клубын гишүүнчлэлийн тарифаас 50% хөнгөлөлттэй
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Хөтөлбөрийн агуулга
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Сард 2×6 = 12 цаг
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Сард 2×6 = 12 цаг
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Хичээлгүй, насанд хүрэгчдийн адил бэлтгэл, тэмцээнд оролцоно
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Өдөр тутмын бэлтгэл (19 цаг хүртэл)
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Бэлтгэл тэмцээн
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм, багшийн урилгаар
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм (хичээлийн бус цагаар)
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Level I тэмцээн
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм, багшийн урилгаар
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Level II тэмцээн (УАШТ)
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм, багшийн урилгаар
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Level III+ (ОУ, ТАШТ, ДАШТ)
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Хийн карабин / ГСК сургалт
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Галт өдөрлөгт оролцох
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          –
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тийм
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тавигдах шаардлага
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Шинэ элсэгч: анхны 4 бичиг баримт
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Цусны бүлгийн хуудас, МПБХ-ны гэрээ, жуниорын II түвшний гэрээ, аюулгүй ажиллагааны шалгалтад тэнцсэн
                        </td>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Түвшин тогтоох шалгалт, А-33, жуниорын III түвшний гэрээ, RP 300+, клубын шүүгчийн 2-р түвшний сургалт, Level 1+ тэмцээнд 60 цагийн RS
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Тавигдах шаардлага
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        12-оос 18 нас хүртэл байх
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Эцэг, эх эсвэл хуулиар эрх олгогдсон асран хамгаалагч нь хүүхдийн төлөөлөгчөөр бүртгүүлж, материал бүрдүүлэн гэрээ байгуулна
                      </span>
                    </li>
                  </ul>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Бүрдүүлэх материал
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Урьдчилсан бүртгэл (энэ хуудасны “Бүртгүүлэх” товчоор)
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Хүүхдийн төрсний гэрчилгээний хуулбар
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Хүүхдийн 3×4 цээж зураг, 4 ширхэг
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Төлөөлөгчийн 3×4 цээж зураг, 1 ширхэг
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Төлөөлөгчийн иргэний үнэмлэхний цахим лавлагаа
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Төлөөлөгчийн оршин суугаа хаягийн цахим лавлагаа
                      </span>
                    </li>
                  </ul>
                  <p style={{ margin: "18px 0 0", fontSize: "14px", color: "#A9ACB4", lineHeight: "1.6" }}>
                    Төлөөлөгчийн нэр хүүхдийн төрсний гэрчилгээнд бичигдсэн, эсвэл асран хамгаалах эрхийн хүчин төгөлдөр баримттай байна. Материалыг хичээл эхлэх өдөр төлөөлөгч биечлэн авчирч, анкет бөглөн гэрээ байгуулна.
                  </p>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Хувцас хэрэгсэл
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Сольж өмсөх, цэвэр ултай заалны пүүз
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Буудлагын бүс зүүх түдүүлтэй өмд
                      </span>
                    </li>
                  </ul>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Бүртгэл баталгаажуулах
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Урьдчилсан бүртгэл илгээсний дараа шинэ ангиудын цагийн хуваарь болон бусад мэдээллийг и-мэйл, утсаар илгээнэ. Хуваарийн дагуу хичээллэх боломжтой бол эхний сарын төлбөрийг шилжүүлснээр бүртгэл баталгаажна. Зарим тохиолдолд шинэ ангийн хуваарь зарлагдах хүртэл 1–2 сар хүлээгдэж болно.
                </p>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  <strong style={{ color: "#FFFFFF" }}>
                    Анги дэвших:
                  </strong>
                  {" "}Хүснэгтэд буй шаардлагуудыг биелүүлсэн бол өргөдлийн маягтыг клубын инструктор эсвэл сургалт хариуцсан менежерт өгнө. Шийдвэр гарсан сардаа шинэ түвшний гэрээ байгуулж, дараа сараас эхлэн шинэ хөтөлбөрөөр хичээллэнэ.
                </p>
              </section>
            </div>
            <aside className="detail-aside">
              <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: "14px", color: "#8D919A" }}>
                  Жуниор · Level 1
                </div>
                <div style={{ margin: "6px 0 4px", fontFamily: "Montserrat, sans-serif", fontSize: "34px", fontWeight: "800", color: "#FFFFFF" }}>
                  750,000₮
                </div>
                <div style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55", marginBottom: "20px" }}>
                  3 сараар, нэмэлт сар 250,000₮
                </div>
                <button type="button" className="btn-y" data-register="junior" style={{ width: "100%", minHeight: "54px", border: "0", cursor: "pointer", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "800", fontSize: "16px", fontFamily: "Inter, sans-serif" }}>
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
                      Утасны дугаар, junior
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
