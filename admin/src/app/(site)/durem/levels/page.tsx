import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CountUp from "@/components/web/CountUp";
import Explorer from "@/components/web/Explorer";

export const metadata: Metadata = { title: "Тэмцээний түвшин" };

export default function LevelsPage() {
  return (
    <div data-page="durem/levels">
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
            <Link className="navlink" href="/durem">
              Спортын дүрэм
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{ color: "#FFFFFF" }}>
              Тэмцээний түвшин
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Тэмцээний түвшин
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Клубын тэмцээнээс дэлхийн аварга хүртэл: 5 түвшин, тус бүрийн шаардлага.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Level I–V
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              M · R · N/A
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
                  5 түвшин
                </h2>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Практик буудлагын тэмцээн 5 түвшинд эрэмбэлэгддэг. Түвшин бүрийн доод шаардлагыг харна уу.
                </p>
                <Explorer className="div-explorer pop" data-explorer>
                  <div className="div-tabs" role="tablist" aria-label="Тэмцээний түвшин">
                    <button type="button" className="div-tab" role="tab" id="tab-lv0" aria-controls="panel-lv0" aria-selected="true" data-div="lv0">
                      Level I
                    </button>
                    <button type="button" className="div-tab" role="tab" id="tab-lv1" aria-controls="panel-lv1" aria-selected="false" data-div="lv1">
                      Level II
                    </button>
                    <button type="button" className="div-tab" role="tab" id="tab-lv2" aria-controls="panel-lv2" aria-selected="false" data-div="lv2">
                      Level III
                    </button>
                    <button type="button" className="div-tab" role="tab" id="tab-lv3" aria-controls="panel-lv3" aria-selected="false" data-div="lv3">
                      Level IV
                    </button>
                    <button type="button" className="div-tab" role="tab" id="tab-lv4" aria-controls="panel-lv4" aria-selected="false" data-div="lv4">
                      Level V
                    </button>
                  </div>
                  <div className="div-stage">
                    <div className="div-panel lv-panel" role="tabpanel" id="panel-lv0" aria-labelledby="tab-lv0" data-panel="lv0">
                      <div className="lv-big">
                        <span>
                          Level
                        </span>
                        <strong>
                          I
                        </strong>
                        <em>
                          Үнэлгээ: 1 оноо
                        </em>
                      </div>
                      <div className="div-info">
                        <h3 className="div-name" style={{ margin: "0" }}>
                          Клуб доторх тэмцээн
                        </h3>
                        <p className="div-desc">
                          Прайм клубт Ням гарагт, сард 3 удаа.
                        </p>
                        <div className="lv-stats">
                          <div className="lv-stat">
                            <CountUp to={40}  />
                            <small>
                              онооны буудалтын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "9%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={3}  />
                            <small>
                              дасгалын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "10%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={10}  />
                            <small>
                              тамирчдын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "3%" }}></span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="div-panel lv-panel" role="tabpanel" id="panel-lv1" aria-labelledby="tab-lv1" data-panel="lv1" hidden>
                      <div className="lv-big">
                        <span>
                          Level
                        </span>
                        <strong>
                          II
                        </strong>
                        <em>
                          Үнэлгээ: 2 оноо
                        </em>
                      </div>
                      <div className="div-info">
                        <h3 className="div-name" style={{ margin: "0" }}>
                          Дотоодын, клуб хоорондох тэмцээн
                        </h3>
                        <p className="div-desc">
                          Прайм клубт сард 1 удаа. Суралцагч гишүүд Range Assistant хийж 10 оноо авна.
                        </p>
                        <div className="lv-stats">
                          <div className="lv-stat">
                            <CountUp to={80}  />
                            <small>
                              онооны буудалтын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "18%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={6}  />
                            <small>
                              дасгалын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "20%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={50}  />
                            <small>
                              тамирчдын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "17%" }}></span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="div-panel lv-panel" role="tabpanel" id="panel-lv2" aria-labelledby="tab-lv2" data-panel="lv2" hidden>
                      <div className="lv-big">
                        <span>
                          Level
                        </span>
                        <strong>
                          III
                        </strong>
                        <em>
                          Үнэлгээ: 3 оноо
                        </em>
                      </div>
                      <div className="div-info">
                        <h3 className="div-name" style={{ margin: "0" }}>
                          Олон улсын тэмцээн
                        </h3>
                        <p className="div-desc">
                          IPSC-ийн календарт бүртгэгдэж, 3 сарын өмнө олон улсад бүртгүүлнэ.
                        </p>
                        <div className="lv-stats">
                          <div className="lv-stat">
                            <CountUp to={150}  />
                            <small>
                              онооны буудалтын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "33%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={12}  />
                            <small>
                              дасгалын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "40%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={120}  />
                            <small>
                              тамирчдын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "40%" }}></span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="div-panel lv-panel" role="tabpanel" id="panel-lv3" aria-labelledby="tab-lv3" data-panel="lv3" hidden>
                      <div className="lv-big">
                        <span>
                          Level
                        </span>
                        <strong>
                          IV
                        </strong>
                        <em>
                          Үнэлгээ: 4 оноо
                        </em>
                      </div>
                      <div className="div-info">
                        <h3 className="div-name" style={{ margin: "0" }}>
                          Бүс нутгийн аварга шалгаруулах тэмцээн
                        </h3>
                        <p className="div-desc">
                          Олон улсаас томилогдсон Range Master шаардлагатай.
                        </p>
                        <div className="lv-stats">
                          <div className="lv-stat">
                            <CountUp to={300}  />
                            <small>
                              онооны буудалтын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "67%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={24}  />
                            <small>
                              дасгалын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "80%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={200}  />
                            <small>
                              тамирчдын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "67%" }}></span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="div-panel lv-panel" role="tabpanel" id="panel-lv4" aria-labelledby="tab-lv4" data-panel="lv4" hidden>
                      <div className="lv-big">
                        <span>
                          Level
                        </span>
                        <strong>
                          V
                        </strong>
                        <em>
                          Үнэлгээ: 5 оноо
                        </em>
                      </div>
                      <div className="div-info">
                        <h3 className="div-name" style={{ margin: "0" }}>
                          Дэлхийн аварга шалгаруулах тэмцээн
                        </h3>
                        <p className="div-desc">
                          IPSC-ийн хамгийн дээд түвшин.
                        </p>
                        <div className="lv-stats">
                          <div className="lv-stat">
                            <CountUp to={450}  />
                            <small>
                              онооны буудалтын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "100%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={30}  />
                            <small>
                              дасгалын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "100%" }}></span>
                            </span>
                          </div>
                          <div className="lv-stat">
                            <CountUp to={300}  />
                            <small>
                              тамирчдын доод хязгаар
                            </small>
                            <span className="lv-bar">
                              <span style={{ width: "100%" }}></span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Explorer>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Түвшин тус бүрийн шаардлага
                </h2>
                <div className="pop lv-table" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">
                          Шаардлага
                        </th>
                        <th scope="col">
                          LI
                        </th>
                        <th scope="col">
                          LII
                        </th>
                        <th scope="col">
                          LIII
                        </th>
                        <th scope="col">
                          LIV
                        </th>
                        <th scope="col">
                          LV
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          01. IPSC дүрмийг баримтлах
                        </th>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          02. Оролцогчид нь тухайн орны IPSC гишүүн байх
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          03. Match Director (зохион байгуулагч)
                        </th>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          04. Range Master (дасгалыг зохиогч)
                        </th>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          05. Өөрийн улсаас томилогдсон Range Master
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          06. Олон улсаас томилогдсон Range Master
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          07. Chief Range Officer (ахлах талбайн шүүгч)
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          08. Дасгал бүрт NROI шүүгч
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          09. Дасгал бүрт IROA шүүгч
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          10. IROA онооны шүүгч
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          11. 6 буудалт тутамд 1 туслах шүүгч
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          12. COF: өөрийн улсад батлуулах
                        </th>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          13. COF: олон улсад батлуулах
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          14. IPSC шийтгэл *
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          15. Chronograph (сумны хурд шалгагч)
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn r">
                            R
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          16. 3 сарын өмнө олон улсад бүртгүүлэх
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          17. 3 жил тутмын IPSC хурлаар зөвшөөрөл олгох
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          18. IPSC-ийн календарт тэмдэглэгдэх
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          19. Тэмцээний дүнг IROA-д давхар тэмдэглэх
                        </th>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn n">
                            N/A
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                        <td>
                          <span className="mrn m">
                            M
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          20. Онооны буудалтын доод хязгаар
                        </th>
                        <td>
                          <b>
                            40
                          </b>
                        </td>
                        <td>
                          <b>
                            80
                          </b>
                        </td>
                        <td>
                          <b>
                            150
                          </b>
                        </td>
                        <td>
                          <b>
                            300
                          </b>
                        </td>
                        <td>
                          <b>
                            450
                          </b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          21. Дасгалын доод хязгаар
                        </th>
                        <td>
                          <b>
                            3
                          </b>
                        </td>
                        <td>
                          <b>
                            6
                          </b>
                        </td>
                        <td>
                          <b>
                            12
                          </b>
                        </td>
                        <td>
                          <b>
                            24
                          </b>
                        </td>
                        <td>
                          <b>
                            30
                          </b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          22. Тамирчдын доод хязгаар
                        </th>
                        <td>
                          <b>
                            10
                          </b>
                        </td>
                        <td>
                          <b>
                            50
                          </b>
                        </td>
                        <td>
                          <b>
                            120
                          </b>
                        </td>
                        <td>
                          <b>
                            200
                          </b>
                        </td>
                        <td>
                          <b>
                            300
                          </b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          23. Тэмцээний үнэлгээ (оноо)
                        </th>
                        <td>
                          <b>
                            1
                          </b>
                        </td>
                        <td>
                          <b>
                            2
                          </b>
                        </td>
                        <td>
                          <b>
                            3
                          </b>
                        </td>
                        <td>
                          <b>
                            4
                          </b>
                        </td>
                        <td>
                          <b>
                            5
                          </b>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "14px", fontSize: "14px", color: "#A9ACB4" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <span className="mrn m">
                      M
                    </span>
                    {" "}Mandatory: шаардлагатай
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <span className="mrn r">
                      R
                    </span>
                    {" "}Recommended: зөвлөхүйц
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <span className="mrn n">
                      N/A
                    </span>
                    {" "}Not applicable: шаардлагагүй
                  </span>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#8D919A", lineHeight: "1.6" }}>
                  * 14-р хэсэг: N/A нь шаардлагагүй гэсэн утгатай боловч 1 болон 2-р түвшний тэмцээнд тухайн орны бүсийн захирал өөрийн дүрэм, журмыг тогтоох эрхтэй.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Ангилал ба багийн дүн
                </h2>
                <div className="pop" style={{ padding: "28px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Тухайн ангилалд 10-аас цөөнгүй тамирчин бүрдэхгүй бол уг ангиллыг үүссэнд тооцохгүй.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        5-аас цөөнгүй баг бүрдээгүй бол багийн дүнг шалгаруулахгүй.
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                      <span>
                        Нэг баг 4 хүнтэй. Багийн хамгийн өндөр оноо авсан 3 тамирчны нийлбэрээр багийн дүнг тооцно.
                      </span>
                    </li>
                  </ul>
                </div>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Товчилсон үгс
                </h2>
                <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Товчлол
                        </th>
                        <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                          Утга
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          IPSC
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          International Practical Shooting Confederation: ОУ-ын практик буудлагын холбоо
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          IROA
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          International Range Officers Association: ОУ-ын тэмцээн шүүх эрхтэй талбайн шүүгчдийн холбоо
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          NROI
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          National Range Officers Institute: үндэсний талбайн шүүгчдийн байгууллага
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Match Director
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Тэмцээний ерөнхий зохион байгуулагч
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Range Master
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Дасгалын зохиомжийг гаргаж, шүүгчдийг болон тэмцээний үеэр гарсан асуудлыг шийдвэрлэнэ
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          COF
                        </th>
                        <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                          Course of fire: дасгалын зохиомж
                        </td>
                      </tr>
                    </tbody>
                  </table>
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
                <Link href="/durem/levels" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "700", color: "#D8AE4A" }}>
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
              <Link className="btn-g" href="/durem/safety" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Аюулгүй ажиллагааны үндсэн дүрэм
              </Link>
              <Link className="btn-g" href="/durem/zevseg" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Зэвсгийн ангилал
              </Link>
              <Link className="btn-g" href="/durem/course-design" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Дасгалын зохиомж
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
