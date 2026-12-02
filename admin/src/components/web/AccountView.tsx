"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/web/providers/AuthProvider";

/* Миний бүртгэл */
export default function AccountView() {
  const router = useRouter();
  const { ready, user, regs, setUser } = useAuth();

  // not logged in → login
  useEffect(() => {
    if (ready && !user) router.replace("/nevtrekh");
  }, [ready, user, router]);

  if (!ready || !user) return <section className="acct" style={{ minHeight: "100vh" }} />;

  const name = user.name || "Гишүүн";
  const initial = (name.split(/\s+/).pop() || "П")[0].toUpperCase();

  return (
    <section className="acct">
      <div className="acct-head">
        <div className="acct-av">{initial}</div>
        <div>
          <p className="acct-hi">Сайн байна уу,</p>
          <h1>{name}</h1>
          <p className="acct-meta">{[user.phone, user.email].filter(Boolean).join(" · ")}</p>
        </div>
        <button type="button" className="btn-g acct-out" onClick={() => { setUser(null, false); router.push("/nevtrekh"); }}>Гарах</button>
      </div>
      <div className="acct-grid">
        <div className="acct-card">
          <h2>Гишүүнчлэл</h2>
          <div className="acct-status"><span className="dot" />Идэвхгүй</div>
          <p>Course 1 сургалтаа дуусгаснаар клубын гишүүн болж, бүх үйл ажиллагаанд оролцох эрх авна.</p>
          <Link href="/surgalt/course1" className="auth-btn as-link">Course 1 үзэх</Link>
        </div>
        <div className="acct-card">
          <h2>Миний бүртгэлүүд</h2>
          {regs.length > 0 ? (
            <ul className="acct-list">
              {regs.map((r, i) => <li key={i}><b>{r.title}</b><small>Илгээсэн · {r.when}</small></li>)}
            </ul>
          ) : (
            <div className="acct-empty">
              <p>Одоогоор бүртгэл алга.</p>
              <button type="button" className="auth-btn ghost" data-register="c1">Сургалтад бүртгүүлэх</button>
            </div>
          )}
        </div>
        <div className="acct-card">
          <h2>Ойрын тэмцээн</h2>
          <p className="acct-big">Ням гараг</p>
          <p>Level I клубын тэмцээн долоо хоног бүр болно.</p>
          <Link href="/temtseen" className="auth-btn ghost as-link">Дэлгэрэнгүй</Link>
        </div>
      </div>
    </section>
  );
}
