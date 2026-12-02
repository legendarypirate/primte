import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Гишүүнчлэл" };

export default function MembershipPage() {
  return (
    <div data-page="gishuunchlel">
      <section style={{ position: "relative", overflow: "hidden", width: "100%", height: "56vh", minHeight: "480px", maxHeight: "620px", display: "flex", alignItems: "flex-end", background: "#15161A" }}>
        <Image src="/images/membership.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "60% 50%" }} priority />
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
              Гишүүнчлэл
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Гишүүнчлэл
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Prime Practical Shooting Club нь 2019 онд байгуулагдсан практик буудлагын спортын клуб. Гишүүд тогтмол бэлтгэл хийж, клубын болон улсын тэмцээнд оролцдог.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Насанд хүрэгчид 18+
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Жуниор 12–18
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Сар бүр сунгана
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <section style={{ marginTop: "64px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Гишүүнчлэлийн төрөл
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Гишүүнчлэлийн эрх сар бүр сунгагдах бөгөөд тухайн сардаа хүчинтэй. Клубын гишүүн тухайн сарын амралтын өдрүүдийн клубын тэмцээн болон Мягмар, Пүрэв гарагийн бэлтгэлд нэмэлт хураамжгүй оролцоно.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
              <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: "14px", fontWeight: "700", color: "#D8AE4A" }}>
                  Насанд хүрэгчид · 18+
                </div>
                <div style={{ margin: "10px 0 4px", fontFamily: "Montserrat, sans-serif", fontSize: "40px", fontWeight: "800", color: "#FFFFFF" }}>
                  250,000₮
                </div>
                <div style={{ fontSize: "15px", color: "#A9ACB4", marginBottom: "20px" }}>
                  сард
                </div>
                <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>
                      Амралтын өдрүүдийн клубын тэмцээнд нэмэлт хураамжгүй
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>
                      Мягмар, Пүрэв гарагийн бэлтгэлд нэмэлт хураамжгүй
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>
                      Клубын бүх үйл ажиллагаанд оролцох эрх
                    </span>
                  </li>
                </ul>
              </div>
              <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: "14px", fontWeight: "700", color: "#D8AE4A" }}>
                  Жуниор · 12–18 нас
                </div>
                <div style={{ margin: "10px 0 4px", fontFamily: "Montserrat, sans-serif", fontSize: "40px", fontWeight: "800", color: "#FFFFFF" }}>
                  JR түвшнээр
                </div>
                <div style={{ fontSize: "15px", color: "#A9ACB4", marginBottom: "20px" }}>
                  суралцагчийн түвшнээс хамаарна
                </div>
                <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#D3D5DA", fontSize: "16px", lineHeight: "1.6" }}>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>
                      Level 1, 2: 3 сараар 750,000₮, нэмэлт сар 250,000₮
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>
                      Level 3: насанд хүрэгчдийн тарифаас 50% хөнгөлөлттэй
                    </span>
                  </li>
                </ul>
                <div style={{ height: "20px" }}></div>
                <Link className="btn-g" href="/surgalt/junior" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "16px", background: "rgba(255,255,255,.08)", color: "#FFFFFF", fontWeight: "600", fontSize: "16px" }}>
                  Жуниор хөтөлбөр
                </Link>
              </div>
            </div>
            <p style={{ margin: "24px 0 0", fontSize: "17px", fontStyle: "italic", color: "#D3D5DA" }}>
              “Практик буудлагын спортод сураад дуусна гэсэн ойлголт байхгүй, насан туршдаа хичээллэх спорт юм.”
            </p>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Гишүүн болох зам
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Гишүүнээр элсэхийн тулд практик буудлагын спортын аюулгүй ажиллагааны сургалтад хамрагдах шаардлагатай. Энэ сургалтыг зөвхөн МПБХ-ны төв клуб (Төв аймаг, Сэргэлэн сум) болон МПБХ-ны Prime клуб явуулах эрхтэй.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "16px" }}>
              <Link className="lift pop" href="/surgalt/course1" style={{ padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px", color: "#E8E9EC" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D8AE4A", color: "#0B0C0E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                  1
                </span>
                <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                  Course 1
                </span>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  1 долоо хоногийн танилцах сургалт. Мягмар, Пүрэв гарагийн бэлтгэлд оролцох эрх нээгдэнэ.
                </span>
              </Link>
              <Link className="lift pop" href="/surgalt/course2" style={{ padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px", color: "#E8E9EC" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                  2
                </span>
                <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                  Course 2
                </span>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Төгссөнөөр суралцагч гишүүн болж, Ням гарагийн 1-р түвшний тэмцээнд оролцож чансааны оноо тооцогдоно.
                </span>
              </Link>
              <a className="lift pop" href="#points" style={{ padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px", color: "#E8E9EC" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                  3
                </span>
                <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                  30 оноо цуглуул
                </span>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Бэлтгэл, тэмцээн, Range Assistant ажлаар оноо цуглуулна.
                </span>
              </a>
              <a className="lift pop" href="#apply" style={{ padding: "24px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px", color: "#E8E9EC" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(216,174,74,.14)", color: "#D8AE4A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Montserrat, sans-serif", fontWeight: "800" }}>
                  4
                </span>
                <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF" }}>
                  Үндсэн гишүүн
                </span>
                <span style={{ fontSize: "14px", color: "#A9ACB4", lineHeight: "1.55" }}>
                  Бүх түвшний тэмцээнд зохих журмын дагуу оролцох эрхтэй.
                </span>
              </a>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" id="points" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Үндсэн гишүүн болохын тулд 30 оноо
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Суралцагч гишүүнээс үндсэн гишүүн болоход нийт 30 оноо цуглуулна. Оноо цуглуулах боломжит аргууд:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div className="pop" style={{ display: "flex", alignItems: "center", gap: "20px", padding: "18px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ flex: "none", width: "64px", fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A" }}>
                  +1
                </span>
                <span style={{ color: "#D3D5DA", fontSize: "16px", lineHeight: "1.5" }}>
                  Мягмар, Пүрэв гарагийн бэлтгэлд оролцох
                </span>
              </div>
              <div className="pop" style={{ display: "flex", alignItems: "center", gap: "20px", padding: "18px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ flex: "none", width: "64px", fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A" }}>
                  +2
                </span>
                <span style={{ color: "#D3D5DA", fontSize: "16px", lineHeight: "1.5" }}>
                  1-р түвшний тэмцээнд оролцож, аюулгүй ажиллагааны алдаа гаргаж DQ авсан
                </span>
              </div>
              <div className="pop" style={{ display: "flex", alignItems: "center", gap: "20px", padding: "18px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ flex: "none", width: "64px", fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A" }}>
                  +5
                </span>
                <span style={{ color: "#D3D5DA", fontSize: "16px", lineHeight: "1.5" }}>
                  1-р түвшний тэмцээнд DQ авалгүй оролцох
                </span>
              </div>
              <div className="pop" style={{ display: "flex", alignItems: "center", gap: "20px", padding: "18px 22px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ flex: "none", width: "64px", fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A" }}>
                  +10
                </span>
                <span style={{ color: "#D3D5DA", fontSize: "16px", lineHeight: "1.5" }}>
                  Сард 1 удаа зохиогддог 2-р түвшний тэмцээнд талбайн шүүгчийн туслах (Range Assistant) хийж туршлага хуримтлуулах
                </span>
              </div>
            </div>
            <div className="pop" style={{ marginTop: "20px", padding: "22px 24px", borderRadius: "20px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#A9ACB4", marginBottom: "10px" }}>
                <span>
                  Жишээ: 2 бэлтгэл + 3 тэмцээн + 1 удаа Range Assistant
                </span>
                <strong style={{ color: "#FFFFFF" }}>
                  2 + 15 + 10 = 27 / 30
                </strong>
              </div>
              <div style={{ height: "10px", borderRadius: "999px", background: "rgba(255,255,255,.08)", overflow: "hidden" }}>
                <div style={{ width: "90%", height: "100%", borderRadius: "999px", background: "#D8AE4A" }}></div>
              </div>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" id="apply" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Үндсэн гишүүнээр элсэх хүсэлт
            </h2>
            <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                30 оноогоо цуглуулж дууссан бол{" "}
                <a href="mailto:registration@prime.mn" style={{ color: "#D8AE4A", fontWeight: "700" }}>
                  registration@prime.mn
                </a>
                {" "}хаяг руу МПБХ-ны гишүүний жилийн хураамж төлсөн баримтаа хавсарган, үндсэн гишүүнээр элсэх хүсэлтээ илгээнэ. Гишүүний дугаараа авснаар Прайм клубын үндсэн гишүүн болно.
              </p>
              <a className="btn-y" href="mailto:registration@prime.mn?subject=Үндсэн гишүүнээр элсэх хүсэлт" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "16px", background: "#D8AE4A", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Хүсэлт илгээх
              </a>
            </div>
          </section>
          <section className="pop" style={{ marginTop: "88px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
              <h2 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                Course 1-ээс эхэл
              </h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "600", lineHeight: "1.55" }}>
                Гишүүнчлэлийн анхан шатны сургалт: 370,000₮. Course 1 + Course 2 хамтад нь 650,000₮.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <button type="button" data-register="c1" style={{ padding: "18px 26px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", border: "0", cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                Course 1-д бүртгүүлэх
              </button>
              <Link href="/surgalt/course1" style={{ padding: "18px 26px", borderRadius: "16px", background: "rgba(11,12,14,.12)", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Дэлгэрэнгүй
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
