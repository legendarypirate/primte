import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: "120px 20px 64px", textAlign: "center" }}>
      <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(80px, 12vw, 140px)", fontWeight: 800, color: "#D8AE4A", lineHeight: 1 }}>404</span>
      <h1 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700, color: "#FFFFFF" }}>Хуудас олдсонгүй</h1>
      <p style={{ margin: 0, color: "#A9ACB4", fontSize: 16 }}>Таны хайсан хуудас байхгүй эсвэл зөөгдсөн байна.</p>
      <Link className="btn-y" href="/" style={{ padding: "16px 26px", borderRadius: 16, background: "#D8AE4A", color: "#0B0C0E", fontWeight: 700, fontSize: 16 }}>Нүүр хуудас руу</Link>
    </section>
  );
}
