import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Дасгалын зохиомж" };

export default function CourseDesignPage() {
  return (
    <div data-page="durem/course-design">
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
              Дасгалын зохиомж
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Дасгалын зохиомж
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Практик буудлагын тэмцээний дасгалыг ямар зарчмаар зохиодог вэ.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              7 зарчим
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              DVC тэнцвэр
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
                  Тэнцвэр: гурван элемент тэнцүү
                </h2>
                <div className="pop" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", marginBottom: "20px" }}>
                  <div style={{ padding: "18px", borderRadius: "20px", background: "#D8AE4A", color: "#0B0C0E", textAlign: "center" }}>
                    <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: ".04em" }}>
                      DILIGENTIA
                    </div>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "28px", fontWeight: "800" }}>
                      Цэц
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "700", opacity: ".7" }}>
                      33%
                    </div>
                  </div>
                  <div style={{ padding: "18px", borderRadius: "20px", background: "#D8AE4A", color: "#0B0C0E", textAlign: "center" }}>
                    <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: ".04em" }}>
                      VIS
                    </div>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "28px", fontWeight: "800" }}>
                      Хүч
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "700", opacity: ".7" }}>
                      33%
                    </div>
                  </div>
                  <div style={{ padding: "18px", borderRadius: "20px", background: "#D8AE4A", color: "#0B0C0E", textAlign: "center" }}>
                    <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: ".04em" }}>
                      CELERITAS
                    </div>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "28px", fontWeight: "800" }}>
                      Хурд
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "700", opacity: ".7" }}>
                      33%
                    </div>
                  </div>
                </div>
                <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
                  Сайн дасгал нь хурд, хүч, цэц гурвыг ижил тэнцүү шалгадаг.
                </p>
              </section>
              <section>
                <h2 className="rise" style={{ margin: "0 0 20px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: "700", color: "#FFFFFF" }}>
                  Дасгал зохиох 7 зарчим
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "14px" }}>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Аюулгүй байдал
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Тэмцээнийг бүх аюулгүй байдлын дүрмийн дагуу зохиож явуулна. 1-рт аюулгүй байдал.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6L5.8 21l1.4-7L2 9.3l7-.8z"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Чанар
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Тэмцээний чанар тухайн дасгалыг гүйцэтгэх бэрхшээлээр тодорхойлогдоно. Дасгалуудыг оролцогчдын бие бялдрын бус, буудлагын чадварыг шалгах зорилгоор тохируулна.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v18M5 7h14M7 7l-4 7a4 4 0 0 0 8 0zM17 7l-4 7a4 4 0 0 0 8 0z"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Баланс
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Хурд, Хүч, Цэц (Diligentia, Vis, Celeritas, DVC) нь практик буудлагын үндсэн гурван элемент. Дасгалыг зохиож тэмцээнийг явуулахдаа эдгээр гурван элементийг ижил тэнцүүгээр тооцно.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                        <path d="M3 3v5h5"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Давтагдашгүй байдал
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Буудлагын зохиомж олон төрөл байх ба тэмцээн бүрт шинэ дасгал зохиох шаардлагагүй боловч нэг дасгалыг олон дахин давтан ашиглахгүй.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20l6-6M14 10l6-6M20 4h-5M20 4v5M4 20h5M4 20v-5"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Чөлөөт байдал
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Тэмцээн нь чөлөөт төрлийнх. Оролцогчид даалгаврыг өөрийн боломж, чадвараар гүйцэтгэнэ. Гэхдээ бие бялдрын, тодорхой байрлалын, зогсох, бууг дахин цэнэглэх зэрэг зайлшгүй нөхцөлүүд байж болно.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 20h18M6 20V10l6-6 6 6v10"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Хүндрэл
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Төрөл бүрийн саад ашиглаж болох ч оролцогчдын бие бялдрын онцлогт ижил тэгш нөхцөлтэй байхаар цаг хугацааны болон буудлагын саадыг тохируулна.
                    </p>
                  </div>
                  <div className="pop lift" style={{ padding: "26px", borderRadius: "24px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "rgba(216,174,74,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"></path>
                        <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "700", color: "#FFFFFF" }}>
                      Тэмцээн
                    </h3>
                    <p style={{ margin: "0", color: "#A9ACB4", fontSize: "15px", lineHeight: "1.65" }}>
                      Зэвсгийг харгалзах ангилалд ангилж, бүх оролцогчдод ижил тэгш нөхцөлийг бүрдүүлнэ.
                    </p>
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
                <Link href="/durem/course-design" style={{ display: "block", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: "15px", fontWeight: "700", color: "#D8AE4A" }}>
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
              <Link className="btn-g" href="/durem/safety" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Аюулгүй ажиллагааны үндсэн дүрэм
              </Link>
              <Link className="btn-g" href="/durem/zevseg" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "14px" }}>
                Зэвсгийн ангилал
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
