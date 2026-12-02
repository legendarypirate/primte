import Link from "next/link";
import CurrentYear from "@/components/web/CurrentYear";

/* Site footer (shared on every page). */
export default function Footer() {
  return (
    <div style={{ padding: "0 20px" }}>
      <footer style={{ maxWidth: "1280px", margin: "96px auto 0", padding: "48px 0 32px", borderTop: "1px solid rgba(255,255,255,.08)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px", fontSize: "15px", color: "#A9ACB4" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "20px", color: "#FFFFFF" }}>
            PRIME
          </span>
          <span style={{ lineHeight: "1.6" }}>
            Монгол улс, Улаанбаатар, Сүхбаатар дүүрэг, 2-р хороо, Нарны зам-25, Урбанек төв
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ color: "#FFFFFF", fontWeight: "700" }}>
            Холбоо барих
          </span>
          <a href="mailto:info@IPSCAA.com">
            info@IPSCAA.com
          </a>
          <a href="tel:86110200">
            8611-0200
          </a>
          <a href="tel:90880200">
            9088-0200 (бүртгэл)
          </a>
          <a href="mailto:registration@prime.mn">
            registration@prime.mn
          </a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ color: "#FFFFFF", fontWeight: "700" }}>
            Сургалт
          </span>
          <Link className="navlink" href="/surgalt/trial">
            Туршилтын буудлага
          </Link>
          <Link className="navlink" href="/surgalt/course1">
            Course 1
          </Link>
          <Link className="navlink" href="/surgalt/course2">
            Course 2
          </Link>
          <Link className="navlink" href="/surgalt/junior">
            Жуниор хөтөлбөр
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ color: "#FFFFFF", fontWeight: "700" }}>
            Сошиал
          </span>
          <div style={{ display: "flex", gap: "10px" }}>
            <a href="#fb" aria-label="Facebook" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(255,255,255,.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8E9EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"></path>
              </svg>
            </a>
            <a href="#ig" aria-label="Instagram" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(255,255,255,.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8E9EC" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.5" cy="6.5" r=".8" fill="#E8E9EC"></circle>
              </svg>
            </a>
            <a href="#yt" aria-label="YouTube" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(255,255,255,.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8E9EC" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4"></rect>
                <path d="M10 9l5 3-5 3z"></path>
              </svg>
            </a>
          </div>
        </div>
        <div style={{ gridColumn: "1 / -1", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,.06)", fontSize: "13px", color: "#8D919A" }}>
          © 2022–
          <CurrentYear />
          {" "}Prime Practical Shooting Club · IPSC Action Air Mongolia ·{" "}
          <Link className="navlink" href="/durem">
            Спортын дүрэм
          </Link>
        </div>
      </footer>
    </div>
  );
}
