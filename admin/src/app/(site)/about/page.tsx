import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Танилцуулга" };

export default function AboutPage() {
  return (
    <div data-page="about">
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
            <span style={{ color: "#FFFFFF" }}>
              Танилцуулга
            </span>
          </nav>
          <h1 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6vw, 76px)", lineHeight: "1.02", letterSpacing: "-.02em", color: "#FFFFFF" }}>
            Танилцуулга
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D3D5DA", maxWidth: "680px" }}>
            Практик буудлагын спорт, IPSC Экшн Эйр төрөл болон Prime клубын тухай.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              IPSC
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Экшн Эйр
            </span>
            <span style={{ padding: "10px 14px", borderRadius: "12px", background: "rgba(11,12,14,.55)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.10)", fontSize: "14px", fontWeight: "600" }}>
              Prime клуб
            </span>
          </div>
        </div>
      </section>
      <div style={{ padding: "0 20px" }}>
        <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <a className="btn-g" href="#ipsc" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "15px" }}>
              IPSC гэж юу вэ?
            </a>
            <a className="btn-g" href="#action-air" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "15px" }}>
              IPSC Экшн Эйр
            </a>
            <a className="btn-g" href="#club" style={{ padding: "12px 18px", borderRadius: "999px", background: "rgba(255,255,255,.06)", color: "#E8E9EC", fontWeight: "600", fontSize: "15px" }}>
              Прайм клуб
            </a>
          </div>
          <section style={{ marginTop: "64px" }}>
            <h2 className="rise" id="ipsc" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              IPSC гэж юу вэ?
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              IPSC нь International Practical Shooting Confederation-ий товчлол бөгөөд мөн практик буудлагын спортыг илэрхийлсэн нэршил юм. Гар буу, карабин, урт буу болон хийн гар буу гэсэн үндсэн 4 төрөлтэй.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  1976.05.24
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  IPSC үүсгэн байгуулагдсан
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  123
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Гишүүн орон
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  4
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Үндсэн төрөл: гар буу, карабин, урт буу, хийн гар буу
                </div>
              </div>
            </div>
            <div style={{ height: "56px" }}></div>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Нас, хүйсийн хязгааргүй
            </h2>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              IPSC-д нас, хүйсийн хязгаар байдаггүй. Тамирчид дараах категорит хуваагдана:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Super Junior
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  16-аас доош
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Junior
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  21-ээс доош
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Senior
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  50-аас дээш
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Super Senior
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  60-аас дээш
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Lady
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Эмэгтэй тамирчид
                </div>
              </div>
            </div>
            <div style={{ height: "56px" }}></div>
            <div className="pop" style={{ padding: "32px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "Montserrat, sans-serif", fontSize: "22px", fontWeight: "700", color: "#FFFFFF" }}>
                Онооны систем: Comstock
              </h3>
              <p style={{ margin: "0", color: "#C3C6CD", fontSize: "16px", lineHeight: "1.7" }}>
                Буудагчийн нийт авсан оноог дасгал гүйцэтгэсэн хугацаанд хувааж{" "}
                <strong style={{ color: "#D8AE4A" }}>
                  hit factor
                </strong>
                -оор үнэлдэг нь уг спортын онцлог юм. Хурдан ч оносон байх ёстой.
              </p>
            </div>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" id="action-air" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              IPSC Экшн Эйр
            </h2>
            <p style={{ margin: "-8px 0 20px", fontSize: "14px", fontWeight: "700", color: "#8D919A" }}>
              Практик буудлагын спортын хийн гар бууны төрөл
            </p>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Практик буудлага нь галт зэвсэг ашиглан богино хугацаанд өгөгдсөн дасгалыг түргэн гүйцэтгэх буудлагын спортын нэг төрөл юм. Тиймээс уриа нь латинаар DILIGENTIA, VIS, CELERITAS (DVC) буюу монголоор Хурд, Хүч, Цэц юм. Практик буудлагын спорт нь эдгээр гурван хүчин зүйлийг тэнцвэртэй ашиглахыг сургадаг.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".04em" }}>
                  DILIGENTIA
                </div>
                <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "36px", fontWeight: "800", color: "#FFFFFF" }}>
                  Цэц
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".04em" }}>
                  VIS
                </div>
                <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "36px", fontWeight: "800", color: "#FFFFFF" }}>
                  Хүч
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", fontWeight: "700", color: "#8D919A", letterSpacing: ".04em" }}>
                  CELERITAS
                </div>
                <div style={{ marginTop: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "36px", fontWeight: "800", color: "#FFFFFF" }}>
                  Хурд
                </div>
              </div>
            </div>
            <div style={{ height: "56px" }}></div>
            <h2 className="rise" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Практик буудлагын 5 төрөл
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <span style={{ display: "inline-flex", padding: "9px 14px", borderRadius: "999px", background: "rgba(216,174,74,.12)", color: "#D8AE4A", fontSize: "14px", fontWeight: "700" }}>
                1. Pistol
              </span>
              <span style={{ display: "inline-flex", padding: "9px 14px", borderRadius: "999px", background: "rgba(216,174,74,.12)", color: "#D8AE4A", fontSize: "14px", fontWeight: "700" }}>
                2. Rifle
              </span>
              <span style={{ display: "inline-flex", padding: "9px 14px", borderRadius: "999px", background: "rgba(216,174,74,.12)", color: "#D8AE4A", fontSize: "14px", fontWeight: "700" }}>
                3. Shotgun
              </span>
              <span style={{ display: "inline-flex", padding: "9px 14px", borderRadius: "999px", background: "rgba(216,174,74,.12)", color: "#D8AE4A", fontSize: "14px", fontWeight: "700" }}>
                4. Mini Rifle
              </span>
              <span style={{ display: "inline-flex", padding: "9px 14px", borderRadius: "999px", background: "rgba(216,174,74,.12)", color: "#D8AE4A", fontSize: "14px", fontWeight: "700" }}>
                5. Action Air
              </span>
            </div>
            <div style={{ height: "24px" }}></div>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Бусад буудлагын төрлөөс ялгагдах гол онцлог нь дасгалын явцад цуглуулсан оноог зарцуулсан хугацаанд хувааж тооцдог бөгөөд аль болох том калибртай сум ашигласан тохиолдолд илүү оноо авах боломжтой. Энэ нь тамирчнаас илүү хүч, ур чадвар шаарддаг.
            </p>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Практик буудлагын спортын үндсэн зорилго нь галт зэвсэгтэй аюулгүй, зөв харьцах соёлыг олон нийтэд түгээх юм. Хичээллэснээр санамсар болгоомжгүй үйлдлээс сум алдаж амь нас, эрүүл мэнд, өмч хөрөнгө хохирохоос урьдчилан сэргийлж сурна. Тус спорт хагас зууны турш дэлхийн олон оронд хөгжихдөө санамсаргүй алдаа эндэгдлийн нэг ч тохиолдол гаргаагүй.
            </p>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Экшн эйр төрөл нь галт зэвсэг ашиглах боломжгүй, хуулиар хориглосон орнуудад эйрсофт хийн бууг ашиглаж уг спортыг хөгжүүлэх зорилгоор үүссэн. Тэмцээний дүрэм, гүйцэтгэл, онооны систем бүгд галт зэвсгийн тэмцээнтэй ижил бөгөөд зөвхөн эйрсофт хийн буу ашигладгаараа ялгаатай. Манай улсад аль аль төрлөөр нь хичээллэх бүрэн боломжтой.
            </p>
          </section>
          <section style={{ marginTop: "88px" }}>
            <h2 className="rise" id="club" style={{ margin: "0 0 24px", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.01em", scrollMarginTop: "110px" }}>
              Prime Practical Shooting Club
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  2019
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Байгуулагдсан
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  ОУПБХ, МПБХ
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Олгосон эрхийн дагуу үйл ажиллагаа явуулдаг
                </div>
              </div>
              <div className="pop" style={{ padding: "24px", borderRadius: "28px", background: "#15161A", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "30px", fontWeight: "800", color: "#D8AE4A", lineHeight: "1.1" }}>
                  Урбанек төв
                </div>
                <div style={{ marginTop: "8px", fontSize: "15px", color: "#A9ACB4", lineHeight: "1.5" }}>
                  Сүхбаатар дүүрэг, Нарны зам-25
                </div>
              </div>
            </div>
            <div style={{ height: "28px" }}></div>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Prime Practical Shooting Club нь Монголын Практик Буудлагын Холбооны харьяа клуб бөгөөд ОУПБХ, МПБХ-ноос олгосон эрхийн дагуу IPSC Action Air төрлийн тамирчин бэлтгэх зорилгоор сургалт явуулах, тэмцээн уралдаан зохион байгуулах, олон улсын тэмцээнд тамирчдаа бэлтгэн оролцуулах үндсэн зорилготой.
            </p>
            <p style={{ margin: "0 0 16px", color: "#C3C6CD", fontSize: "17px", lineHeight: "1.75", maxWidth: "75ch" }}>
              Гишүүнээр элсэхийн тулд аюулгүй ажиллагааны анхан шатны сургалтад хамрагдаж, гэрчилгээ авсан байх шаардлагатай. Ажлын өдрүүдэд тамирчид хувийн бэлтгэл хангах зорилгоор клубынхээ зааланд бэлтгэл хийх боломжтой.
            </p>
          </section>
          <section className="pop" style={{ marginTop: "88px", borderRadius: "32px", background: "#D8AE4A", color: "#0B0C0E", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
              <h2 style={{ margin: "0", fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: "800", letterSpacing: "-.01em" }}>
                Клубт нэгдэх үү?
              </h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "600", lineHeight: "1.55" }}>
                Гишүүнчлэлийн нөхцөл, хураамж, үндсэн гишүүн болох замыг харна уу.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/gishuunchlel" style={{ padding: "18px 26px", borderRadius: "16px", background: "#0B0C0E", color: "#FFFFFF", fontWeight: "700", fontSize: "16px" }}>
                Гишүүнчлэл
              </Link>
              <Link href="/surgalt" style={{ padding: "18px 26px", borderRadius: "16px", background: "rgba(11,12,14,.12)", color: "#0B0C0E", fontWeight: "700", fontSize: "16px" }}>
                Сургалтууд
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
