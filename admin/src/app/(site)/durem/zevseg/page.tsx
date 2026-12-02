import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Explorer from "@/components/web/Explorer";
import DivisionQuiz from "@/components/web/DivisionQuiz";

export const metadata: Metadata = { title: "Зэвсгийн ангилал" };

export default function DivisionsPage() {
  return (
    <div data-page="durem/zevseg">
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
              Зэвсгийн ангилал
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Зэвсгийн ангилал
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Action Air-ийн 6 дивишн. Буугаа сонгоод шаардлагыг нь харьцуулж, аль нь танд тохирохыг 3 асуултаар олоорой.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              6 дивишн
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Дайзны багтаамж
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              3 асуулт
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section style={{ marginTop: "56px" }}>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Дивишн буюу зэвсгийн ангилал нь 6 төрөл бөгөөд тэмцээн зохион байгуулагч аль ангиллаар тэмцээн явуулахыг зарлана. Буудагч өөрийн зэвсгээр аль төрлөөр орж болохыг сонгож оролцоно. Ангиллууд хоорондоо холилдохгүй; бүгд өөрийн ангиллын шаардлагын дагуу гар буугаа бэлдэнэ. Өөрийн дивишнээ сонгоод түүнийгээ тууштай хөгжүүлэх нь амжилтын үндэс.
            </p>
            <Explorer className="div-explorer pop">
              <div className="div-tabs" role="tablist" aria-label="Зэвсгийн ангилал">
                <button type="button" className="div-tab" role="tab" id="tab-open" aria-controls="panel-open" aria-selected="true" data-div="open">
                  Open
                </button>
                <button type="button" className="div-tab" role="tab" id="tab-standard" aria-controls="panel-standard" aria-selected="false" data-div="standard">
                  Standard
                </button>
                <button type="button" className="div-tab" role="tab" id="tab-classic" aria-controls="panel-classic" aria-selected="false" data-div="classic">
                  Classic
                </button>
                <button type="button" className="div-tab" role="tab" id="tab-production" aria-controls="panel-production" aria-selected="false" data-div="production">
                  Production
                </button>
                <button type="button" className="div-tab" role="tab" id="tab-po" aria-controls="panel-po" aria-selected="false" data-div="po">
                  Production Optics{" "}
                  <small>
                    удахгүй
                  </small>
                </button>
                <button type="button" className="div-tab" role="tab" id="tab-pol" aria-controls="panel-pol" aria-selected="false" data-div="pol">
                  Production Optics Light{" "}
                  <small>
                    удахгүй
                  </small>
                </button>
              </div>
              <div className="div-stage">
                <div className="div-panel" role="tabpanel" id="panel-open" aria-labelledby="tab-open" data-panel="open">
                  <div className="div-art">
                    <div className="div-gun">
                      <Image src="/images/guns/open.png" alt="Open ангиллын гар буу" width={258} height={183} className="gun-photo gun-open" />
                    </div>
                    <span className="div-art-label">
                      Open
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Опен буюу чөлөөт ангилал
                    </div>
                    <h3 className="div-name">
                      Open
                    </h3>
                    <p className="div-desc">
                      Зэвсгийн хэмжээг хязгаарладаггүй. Зөвхөн дайзны хэмжээг хязгаарлах бөгөөд 170 мм-ээс бага хэмжээтэй, 28-аас илүүгүй ВВ сумаар цэнэглэнэ.
                    </p>
                    <div className="div-mag">
                      <div className="div-mag-top">
                        <span>
                          Дайзны багтаамж
                        </span>
                        <strong>
                          <span className="cap-num" data-cap="28">
                            28
                          </span>
                          {" "}BB
                        </strong>
                      </div>
                      <div className="bb" aria-label="28 ширхэг ВВ сум">
                        <i style={{ "--i": "0" }}></i>
                        <i style={{ "--i": "1" }}></i>
                        <i style={{ "--i": "2" }}></i>
                        <i style={{ "--i": "3" }}></i>
                        <i style={{ "--i": "4" }}></i>
                        <i style={{ "--i": "5" }}></i>
                        <i style={{ "--i": "6" }}></i>
                        <i style={{ "--i": "7" }}></i>
                        <i style={{ "--i": "8" }}></i>
                        <i style={{ "--i": "9" }}></i>
                        <i style={{ "--i": "10" }}></i>
                        <i style={{ "--i": "11" }}></i>
                        <i style={{ "--i": "12" }}></i>
                        <i style={{ "--i": "13" }}></i>
                        <i style={{ "--i": "14" }}></i>
                        <i style={{ "--i": "15" }}></i>
                        <i style={{ "--i": "16" }}></i>
                        <i style={{ "--i": "17" }}></i>
                        <i style={{ "--i": "18" }}></i>
                        <i style={{ "--i": "19" }}></i>
                        <i style={{ "--i": "20" }}></i>
                        <i style={{ "--i": "21" }}></i>
                        <i style={{ "--i": "22" }}></i>
                        <i style={{ "--i": "23" }}></i>
                        <i style={{ "--i": "24" }}></i>
                        <i style={{ "--i": "25" }}></i>
                        <i style={{ "--i": "26" }}></i>
                        <i style={{ "--i": "27" }}></i>
                      </div>
                    </div>
                    <ul className="div-sw">
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Электрон түргэн хараа
                        <b>
                          Зөвшөөрнө
                        </b>
                      </li>
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Хошууны тоноглол (компенсатор)
                        <b>
                          Зөвшөөрнө
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        IPSC хайрцагт багтах
                        <b>
                          Шаардлагагүй
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Продакшн лист
                        <b>
                          Шаардлагагүй
                        </b>
                      </li>
                    </ul>
                    <div className="div-share">
                      <span>
                        ДАШТ 2018 тамирчид
                      </span>
                      <span className="bar">
                        <span style={{ width: "36%" }}></span>
                      </span>
                      <strong>
                        175 / 481
                      </strong>
                    </div>
                    <details className="div-tips">
                      <summary>
                        Зөвлөмж
                      </summary>
                      <ul>
                        <li>
                          Нэмэлт тоноглол өртөг өндөр тул судалгаа сайтар хийж, санхүүгийн ачааллаа зөв тооцоолно уу.
                        </li>
                        <li>
                          ДАШТ-нд оролцсон 481 тамирчны 175 нь опен ангилалд өрсөлдсөн, өрсөлдөөн маш ширүүн.
                        </li>
                      </ul>
                    </details>
                  </div>
                </div>
                <div className="div-panel" role="tabpanel" id="panel-standard" aria-labelledby="tab-standard" data-panel="standard" hidden>
                  <div className="div-art">
                    <div className="div-gun">
                      <Image src="/images/guns/standard.png" alt="Standard ангиллын гар буу" width={571} height={397} className="gun-photo gun-standard" />
                    </div>
                    <span className="div-art-label">
                      Standard
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Стандарт ангилал
                    </div>
                    <h3 className="div-name">
                      Standard
                    </h3>
                    <p className="div-desc">
                      Зэвсгийн хэмжээ IPSC box-д таарах ёстой. Дайзыг 18-аас илүүгүй ВВ сумаар цэнэглэнэ.
                    </p>
                    <div className="div-mag">
                      <div className="div-mag-top">
                        <span>
                          Дайзны багтаамж
                        </span>
                        <strong>
                          <span className="cap-num" data-cap="18">
                            18
                          </span>
                          {" "}BB
                        </strong>
                      </div>
                      <div className="bb" aria-label="18 ширхэг ВВ сум">
                        <i style={{ "--i": "0" }}></i>
                        <i style={{ "--i": "1" }}></i>
                        <i style={{ "--i": "2" }}></i>
                        <i style={{ "--i": "3" }}></i>
                        <i style={{ "--i": "4" }}></i>
                        <i style={{ "--i": "5" }}></i>
                        <i style={{ "--i": "6" }}></i>
                        <i style={{ "--i": "7" }}></i>
                        <i style={{ "--i": "8" }}></i>
                        <i style={{ "--i": "9" }}></i>
                        <i style={{ "--i": "10" }}></i>
                        <i style={{ "--i": "11" }}></i>
                        <i style={{ "--i": "12" }}></i>
                        <i style={{ "--i": "13" }}></i>
                        <i style={{ "--i": "14" }}></i>
                        <i style={{ "--i": "15" }}></i>
                        <i style={{ "--i": "16" }}></i>
                        <i style={{ "--i": "17" }}></i>
                      </div>
                    </div>
                    <ul className="div-sw">
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Электрон түргэн хараа
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Хошууны тоноглол (компенсатор)
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        IPSC хайрцагт багтах
                        <b>
                          Шаардлагатай
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Продакшн лист
                        <b>
                          Шаардлагагүй
                        </b>
                      </li>
                    </ul>
                    <div className="div-share">
                      <span>
                        ДАШТ 2018 тамирчид
                      </span>
                      <span className="bar">
                        <span style={{ width: "44%" }}></span>
                      </span>
                      <strong>
                        213 / 481
                      </strong>
                    </div>
                    <details className="div-tips">
                      <summary>
                        Зөвлөмж
                      </summary>
                      <ul>
                        <li>
                          Ерөнхийдөө түргэн хараа, компенсаторгүй, богино дайзтай опен ангилал гэж ойлгож болно.
                        </li>
                        <li>
                          Хамгийн тохиромжтой нь Hi-Capa, STI төрлийн гар буу. Шаардлага хангаж байвал CNC, 3D printer-ээр хүртэл өөрөө хийж болно.
                        </li>
                        <li>
                          ДАШТ-нд 481 тамирчны 213 нь стандарт ангилалд өрсөлдсөн.
                        </li>
                      </ul>
                    </details>
                  </div>
                </div>
                <div className="div-panel" role="tabpanel" id="panel-classic" aria-labelledby="tab-classic" data-panel="classic" hidden>
                  <div className="div-art">
                    <div className="div-gun">
                      <Image src="/images/guns/classic.png" alt="Classic ангиллын гар буу" width={351} height={234} className="gun-photo gun-classic" />
                    </div>
                    <span className="div-art-label">
                      Classic
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Классик ангилал
                    </div>
                    <h3 className="div-name">
                      Classic
                    </h3>
                    <p className="div-desc">
                      Зөвхөн 1911 загварын гар буунд зориулсан, IPSC box-д таарах ёстой дивишн. Дайзыг 10-аас илүүгүй ВВ сумаар цэнэглэнэ.
                    </p>
                    <div className="div-mag">
                      <div className="div-mag-top">
                        <span>
                          Дайзны багтаамж
                        </span>
                        <strong>
                          <span className="cap-num" data-cap="10">
                            10
                          </span>
                          {" "}BB
                        </strong>
                      </div>
                      <div className="bb" aria-label="10 ширхэг ВВ сум">
                        <i style={{ "--i": "0" }}></i>
                        <i style={{ "--i": "1" }}></i>
                        <i style={{ "--i": "2" }}></i>
                        <i style={{ "--i": "3" }}></i>
                        <i style={{ "--i": "4" }}></i>
                        <i style={{ "--i": "5" }}></i>
                        <i style={{ "--i": "6" }}></i>
                        <i style={{ "--i": "7" }}></i>
                        <i style={{ "--i": "8" }}></i>
                        <i style={{ "--i": "9" }}></i>
                      </div>
                    </div>
                    <ul className="div-sw">
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Электрон түргэн хараа
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Хошууны тоноглол (компенсатор)
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        IPSC хайрцагт багтах
                        <b>
                          Шаардлагатай
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Продакшн лист
                        <b>
                          Шаардлагагүй
                        </b>
                      </li>
                    </ul>
                    <div className="div-share">
                      <span>
                        ДАШТ 2018 тамирчид
                      </span>
                      <span className="bar">
                        <span style={{ width: "7%" }}></span>
                      </span>
                      <strong>
                        33 / 481
                      </strong>
                    </div>
                    <details className="div-tips">
                      <summary>
                        Зөвлөмж
                      </summary>
                      <ul>
                        <li>
                          Дайзандаа ердөө 10 сумтай тул дайз солих техник хурдасч, дайз солих цэгээ нарийн тодорхойлж сурна.
                        </li>
                        <li>
                          ДАШТ-нд 481 тамирчны 33 нь классикт өрсөлдсөн. Цөөн ч туршлагатай буудагчид.
                        </li>
                        <li>
                          Классик буу шууд стандарт ангиллын тэмцээнд оролцоход бэлэн байх ёстой.
                        </li>
                      </ul>
                    </details>
                  </div>
                </div>
                <div className="div-panel" role="tabpanel" id="panel-production" aria-labelledby="tab-production" data-panel="production" hidden>
                  <div className="div-art">
                    <div className="div-gun">
                      <Image src="/images/guns/production.png" alt="Production ангиллын гар буу" width={900} height={600} className="gun-photo gun-production" />
                    </div>
                    <span className="div-art-label">
                      Production
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Продакшн ангилал
                    </div>
                    <h3 className="div-name">
                      Production
                    </h3>
                    <p className="div-desc">
                      Зөвхөн продакшн лист-нд багтсан гар бууг хэрэглэнэ. 127 мм гол төмөртэй байх ба өөр төрлийн гар бууг зөвшөөрөхгүй.
                    </p>
                    <div className="div-mag">
                      <div className="div-mag-top">
                        <span>
                          Дайзны багтаамж
                        </span>
                        <strong>
                          <span className="cap-num" data-cap="15">
                            15
                          </span>
                          {" "}BB
                        </strong>
                      </div>
                      <div className="bb" aria-label="15 ширхэг ВВ сум">
                        <i style={{ "--i": "0" }}></i>
                        <i style={{ "--i": "1" }}></i>
                        <i style={{ "--i": "2" }}></i>
                        <i style={{ "--i": "3" }}></i>
                        <i style={{ "--i": "4" }}></i>
                        <i style={{ "--i": "5" }}></i>
                        <i style={{ "--i": "6" }}></i>
                        <i style={{ "--i": "7" }}></i>
                        <i style={{ "--i": "8" }}></i>
                        <i style={{ "--i": "9" }}></i>
                        <i style={{ "--i": "10" }}></i>
                        <i style={{ "--i": "11" }}></i>
                        <i style={{ "--i": "12" }}></i>
                        <i style={{ "--i": "13" }}></i>
                        <i style={{ "--i": "14" }}></i>
                      </div>
                    </div>
                    <ul className="div-sw">
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Электрон түргэн хараа
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="off">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Хошууны тоноглол (компенсатор)
                        <b>
                          Үгүй
                        </b>
                      </li>
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        IPSC хайрцагт багтах
                        <b>
                          Шаардлагатай
                        </b>
                      </li>
                      <li className="on">
                        <span className="sw-dot" aria-hidden="true"></span>
                        Продакшн лист
                        <b>
                          Шаардлагатай
                        </b>
                      </li>
                    </ul>
                    <div className="div-share">
                      <span>
                        ДАШТ 2018 тамирчид
                      </span>
                      <span className="bar">
                        <span style={{ width: "12%" }}></span>
                      </span>
                      <strong>
                        60 / 481
                      </strong>
                    </div>
                    <details className="div-tips">
                      <summary>
                        Зөвлөмж
                      </summary>
                      <ul>
                        <li>
                          Нэмэлт тоноглол хийхгүй тул санхүүгийн ачаалал хамгийн бага.
                        </li>
                        <li>
                          Glock төрлийн далд чавхтай буу эхний буудалтад давуу талтай.
                        </li>
                        <li>
                          Хамгийн тохиромжтой нь Tokyo Marui Glock 17: сэлбэг түгээмэл, хөнгөн замагтай.
                        </li>
                        <li>
                          ДАШТ 2018-нд 481-ээс 60 нь продакшнд өрсөлдсөн, хурдацтай нэмэгдэж байна.
                        </li>
                      </ul>
                    </details>
                  </div>
                </div>
                <div className="div-panel" role="tabpanel" id="panel-po" aria-labelledby="tab-po" data-panel="po" hidden>
                  <div className="div-art">
                    <div className="div-gun">
                      <Image src="/images/guns/po.png" alt="Production Optics ангиллын гар буу" width={708} height={583} className="gun-photo gun-po" />
                    </div>
                    <span className="div-art-label">
                      Production Optics
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Продакшн оптикс ангилал
                    </div>
                    <h3 className="div-name">
                      Production Optics
                    </h3>
                    <p className="div-desc">
                      Энэ ангиллын мэдээлэл тун удахгүй нэмэгдэнэ.
                    </p>
                    <span className="div-soon">
                      Тун удахгүй
                    </span>
                  </div>
                </div>
                <div className="div-panel" role="tabpanel" id="panel-pol" aria-labelledby="tab-pol" data-panel="pol" hidden>
                  <div className="div-art">
                    <div className="div-gun">
                      <svg viewBox="0 0 400 270" role="img" aria-label="Гар бууны зураглал" style={{ width: "100%", maxWidth: "520px", height: "auto", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.55))" }}>
                        <rect x="40" y="86" width="290" height="18" rx="3" fill="#2B2E36"></rect>
                        <path d="M64 100 L134 100 L126 214 Q124 224 114 224 L60 224 Q50 224 52 214 Z" fill="#2B2E36"></path>
                        <path d="M68 140 L124 140 M66 160 L122 160 M64 180 L120 180" stroke="#353842" strokeWidth="3"></path>
                        <rect x="50" y="222" width="80" height="10" rx="4" fill="#1E2026"></rect>
                        <path d="M160 104 Q160 150 196 152 L236 152 Q244 152 244 144 L244 104" fill="none" stroke="#2B2E36" strokeWidth="9" strokeLinejoin="round"></path>
                        <path d="M196 104 Q192 124 200 136" fill="none" stroke="#D8AE4A" strokeWidth="5" strokeLinecap="round"></path>
                        <rect x="40" y="42" width="296" height="46" rx="2" fill="#3B3F4A"></rect>
                        <line x1="52" y1="48" x2="52" y2="82" stroke="#2A2D35" strokeWidth="3"></line>
                        <line x1="60" y1="48" x2="60" y2="82" stroke="#2A2D35" strokeWidth="3"></line>
                        <line x1="68" y1="48" x2="68" y2="82" stroke="#2A2D35" strokeWidth="3"></line>
                        <line x1="76" y1="48" x2="76" y2="82" stroke="#2A2D35" strokeWidth="3"></line>
                        <line x1="84" y1="48" x2="84" y2="82" stroke="#2A2D35" strokeWidth="3"></line>
                        <rect x="300" y="36" width="8" height="8" rx="1" fill="#2B2E36"></rect>
                        <rect x="48" y="34" width="14" height="10" rx="2" fill="#2B2E36"></rect>
                        <rect x="336" y="56" width="10" height="16" rx="2" fill="#1E2026"></rect>
                        <rect x="110" y="20" width="40" height="22" rx="8" fill="#2B2E36"></rect>
                        <circle cx="130.0" cy="31" r="6" fill="#FF4A2B" opacity=".9"></circle>
                        <circle cx="130.0" cy="31" r="3" fill="#FFD2C7"></circle>
                      </svg>
                    </div>
                    <span className="div-art-label">
                      Production Optics Light
                    </span>
                  </div>
                  <div className="div-info">
                    <div className="div-mn">
                      Продакшн оптикс лайт ангилал
                    </div>
                    <h3 className="div-name">
                      Production Optics Light
                    </h3>
                    <p className="div-desc">
                      Энэ ангиллын мэдээлэл тун удахгүй нэмэгдэнэ.
                    </p>
                    <span className="div-soon">
                      Тун удахгүй
                    </span>
                  </div>
                </div>
              </div>
            </Explorer>
            <DivisionQuiz />
          </section>
          <section style={{ marginTop: "72px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Ангиллын харьцуулалт
            </h2>
            <div className="pop" style={{ overflowX: "auto", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", lineHeight: "1.55", minWidth: "520px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                      Шаардлага
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                      Open
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                      Standard
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                      Classic
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "14px 16px", fontSize: "13px", fontWeight: "700", color: "#D8AE4A", borderBottom: "1px solid rgba(255,255,255,.1)", whiteSpace: "nowrap" }}>
                      Production
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      IPSC хайрцагт багтах
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагагүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      127 мм гол төмөртэй байх
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Дайзны хамгийн том хэмжээ
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      170 мм (Хавсралт E2)
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Дайзны сумны хязгаар
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      28
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      18
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      10
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      15
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Гар бууны биеэс хамгийн хол байх зай
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      50 мм (Дүрмийн 5.2.5)
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      50 мм
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      50 мм
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      50 мм
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Дүрмийн 5.2.10 / хавсралт E2
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагагүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Шаардлагатай
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Электрон түргэн хараа
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрнө
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontWeight: "600", color: "#FFFFFF", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Хошууны нэмэлт тоноглол
                    </th>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрнө
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                    <td style={{ padding: "14px 16px", color: "#C3C6CD", borderBottom: "1px solid rgba(255,255,255,.06)", verticalAlign: "top" }}>
                      Зөвшөөрөхгүй
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section style={{ marginTop: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link className="btn-g" href="/durem/safety" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Аюулгүй ажиллагааны үндсэн дүрэм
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
