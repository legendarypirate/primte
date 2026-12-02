"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth, type AuthAction } from "@/components/web/providers/AuthProvider";
import { check, type Rule } from "@/lib/web/validate";

type Panel = AuthAction | "sent";
const ORDER: Panel[] = ["login", "signup"];

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
);
const Eye = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
  </svg>
);

function pwScore(v: string) {
  let sc = 0;
  if (v.length >= 8) sc++;
  if (/[A-ZА-ЯЁӨҮ]/.test(v) && /[a-zа-яёөү]/.test(v)) sc++;
  if (/\d/.test(v)) sc++;
  if (/[^\w\s]/.test(v) || v.length >= 12) sc++;
  return sc;
}

type FieldDef = { name: string; rule: Rule };
const FIELDS: Record<AuthAction, FieldDef[]> = {
  login: [{ name: "id", rule: "login" }, { name: "pw", rule: "pw" }],
  signup: [{ name: "name", rule: "cyr" }, { name: "phone", rule: "phone" }, { name: "email", rule: "email" }, { name: "pw", rule: "newpw" }],
  forgot: [{ name: "email", rule: "email" }],
};

/** One form panel's state: values, errors, server message, busy flag. */
function useForm(kind: AuthAction) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const bind = (name: string, rule: Rule, opts: { digits?: boolean } = {}) => ({
    name,
    value: values[name] || "",
    "aria-invalid": errors[name] ? (true as const) : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = opts.digits ? e.target.value.replace(/\D/g, "").slice(0, 8) : e.target.value;
      setValues((s) => ({ ...s, [name]: v }));
      if (errors[name] && !check(v, rule)) setErrors((er) => ({ ...er, [name]: "" }));
    },
  });

  const validate = (form: HTMLFormElement) => {
    const next: Record<string, string> = {};
    let first: string | null = null;
    for (const f of FIELDS[kind]) {
      next[f.name] = check(values[f.name] || "", f.rule);
      if (next[f.name] && !first) first = f.name;
    }
    setErrors(next);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const reset = () => { setValues({}); setErrors({}); setMsg(""); };
  return { values, errors, msg, setMsg, busy, setBusy, bind, validate, reset };
}

function PwInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <span className="pw">
      <input className="in" {...props} type={show ? "text" : "password"} />
      <button type="button" className="pw-eye" aria-pressed={show} aria-label={show ? "Нууц үг нуух" : "Нууц үг харуулах"} onClick={() => setShow((s) => !s)}>
        <Eye />
      </button>
    </span>
  );
}

export default function LoginView() {
  const router = useRouter();
  const { ready, user, call, setUser } = useAuth();
  const [panel, setPanel] = useState<Panel>("login");
  const [dir, setDir] = useState<"" | "in-r" | "in-l">("");
  const [remember, setRemember] = useState(true);
  const [agree, setAgree] = useState(false);
  const [agreeErr, setAgreeErr] = useState("");
  const [sentTo, setSentTo] = useState("");
  const login = useForm("login");
  const signup = useForm("signup");
  const forgot = useForm("forgot");

  // already logged in → account
  useEffect(() => {
    if (ready && user) router.replace("/account");
  }, [ready, user, router]);

  const show = (name: Panel, d?: "in-r" | "in-l") => {
    if (name === panel) return;
    setDir(d || (ORDER.includes(name) && ORDER.indexOf(name) >= ORDER.indexOf(panel) ? "in-r" : "in-l"));
    setPanel(name);
    [login, signup, forgot].forEach((f) => f.setMsg(""));
  };

  const submit = (kind: AuthAction, f: ReturnType<typeof useForm>) => async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    f.setMsg("");
    const form = e.currentTarget;
    let ok = f.validate(form);
    if (kind === "signup") {
      setAgreeErr(agree ? "" : "Дүрмийг зөвшөөрнө үү");
      if (!agree && ok) { ok = false; form.querySelector<HTMLElement>('[name="agree"]')?.focus(); }
    }
    if (!ok) return;
    const data: Record<string, string> = {};
    FIELDS[kind].forEach(({ name }) => { data[name] = (f.values[name] || "").trim(); });
    f.setBusy(true);
    try {
      const res = await call(kind, data);
      if (kind === "forgot") {
        setSentTo(data.email);
        show("sent", "in-r");
      } else {
        setUser({ name: res.name || data.name || "", email: res.email || data.email || "", phone: res.phone || data.phone || "" },
          kind === "signup" || remember);
        f.reset();
        router.push("/account");
      }
    } catch (err) {
      f.setMsg((err as Error).message || "Сүлжээний алдаа. Дахин оролдоно уу.");
    } finally {
      f.setBusy(false);
    }
  };

  const anim = (name: Panel) => `auth-p${panel === name && dir ? " " + dir : ""}`;
  const btn = (busy: boolean, label: string) => (
    <button type="submit" className="auth-btn" disabled={busy}>
      {busy ? (<><span className="spin" aria-hidden="true" />Түр хүлээнэ үү…</>) : label}
    </button>
  );
  const score = pwScore(signup.values.pw || "");
  const pwVal = signup.values.pw || "";

  return (
    <section className="auth">
      <div className="auth-photo">
        <Image src="/images/membership.jpg" alt="" fill sizes="50vw" priority />
        <div className="auth-photo-in">
          <h2>Клубын гишүүдийн булан</h2>
          <ul className="auth-perks">
            <li><Check />Сургалт, тэмцээний бүртгэлээ нэг дор харах</li>
            <li><Check />Ням гарагийн клубын тэмцээнд бүртгүүлэх</li>
            <li><Check />Гишүүнчлэлийн хугацаа, төлбөрөө шалгах</li>
          </ul>
        </div>
      </div>
      <div className="auth-side">
        <div className="auth-card" id="auth">
          {(panel === "login" || panel === "signup") && (
            <div className="seg" role="tablist" aria-label="Нэвтрэх эсвэл бүртгүүлэх" data-on={panel}>
              <button type="button" role="tab" className={`seg-b${panel === "login" ? " on" : ""}`} aria-selected={panel === "login"} onClick={() => show("login")}>Нэвтрэх</button>
              <button type="button" role="tab" className={`seg-b${panel === "signup" ? " on" : ""}`} aria-selected={panel === "signup"} onClick={() => show("signup")}>Бүртгэл үүсгэх</button>
              <span className="seg-i" aria-hidden="true" />
            </div>
          )}

          {panel === "login" && (
            <form className={anim("login")} noValidate onSubmit={submit("login", login)}>
              <h1 className="auth-h">Тавтай морил</h1>
              <p className="auth-sub">Утас эсвэл и-мэйлээрээ нэвтэрнэ үү.</p>
              <label className="f">
                <span className="f-l">Утас эсвэл и-мэйл</span>
                <input className="in" autoComplete="username" placeholder="9988 7766 эсвэл name@mail.com" {...login.bind("id", "login")} />
                <span className="err">{login.errors.id}</span>
              </label>
              <label className="f">
                <span className="f-l f-row">Нууц үг <a href="#" className="auth-link" onClick={(e) => { e.preventDefault(); show("forgot", "in-r"); }}>Мартсан?</a></span>
                <PwInput autoComplete="current-password" placeholder="••••••••" {...login.bind("pw", "pw")} />
                <span className="err">{login.errors.pw}</span>
              </label>
              <label className="chk"><input type="checkbox" name="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span>Намайг сана</span></label>
              <p className="auth-msg" role="alert">{login.msg}</p>
              {btn(login.busy, "Нэвтрэх")}
            </form>
          )}

          {panel === "signup" && (
            <form className={anim("signup")} noValidate onSubmit={submit("signup", signup)}>
              <h1 className="auth-h">Бүртгэл үүсгэх</h1>
              <p className="auth-sub">Сургалт, тэмцээнд бүртгүүлэхэд хэрэгтэй.</p>
              <label className="f">
                <span className="f-l">Овог, НЭР</span>
                <input className="in" autoComplete="name" placeholder="Баатар БОЛД" {...signup.bind("name", "cyr")} />
                <span className="err">{signup.errors.name}</span>
              </label>
              <div className="auth-2">
                <label className="f">
                  <span className="f-l">Утас</span>
                  <input className="in" type="tel" inputMode="numeric" maxLength={8} autoComplete="tel" placeholder="8 оронтой" {...signup.bind("phone", "phone", { digits: true })} />
                  <span className="err">{signup.errors.phone}</span>
                </label>
                <label className="f">
                  <span className="f-l">И-мэйл</span>
                  <input className="in" type="email" autoComplete="email" placeholder="name@mail.com" {...signup.bind("email", "email")} />
                  <span className="err">{signup.errors.email}</span>
                </label>
              </div>
              <label className="f">
                <span className="f-l">Нууц үг</span>
                <PwInput autoComplete="new-password" placeholder="Дор хаяж 8 тэмдэгт" {...signup.bind("pw", "newpw")} />
                <span className="pw-meter" aria-hidden="true">
                  <i style={{ width: `${pwVal ? Math.max(score, 1) * 25 : 0}%`, backgroundColor: ["#FF8A7A", "#FF8A7A", "#E8B95A", "#D8AE4A", "#7BD88F"][score] }} />
                </span>
                <span className="err">{signup.errors.pw}</span>
              </label>
              <label className="chk">
                <input type="checkbox" name="agree" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (e.target.checked) setAgreeErr(""); }} />
                <span>Клубын <Link href="/durem/safety" className="auth-link">аюулгүй ажиллагааны дүрэм</Link>-ийг зөвшөөрч байна</span>
              </label>
              <span className="err">{agreeErr}</span>
              <p className="auth-msg" role="alert">{signup.msg}</p>
              {btn(signup.busy, "Бүртгэл үүсгэх")}
            </form>
          )}

          {panel === "forgot" && (
            <form className={anim("forgot")} noValidate onSubmit={submit("forgot", forgot)}>
              <button type="button" className="auth-back" onClick={() => show("login", "in-l")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>Буцах
              </button>
              <h1 className="auth-h">Нууц үг сэргээх</h1>
              <p className="auth-sub">Бүртгэлтэй и-мэйл хаягаа оруулбал сэргээх холбоос илгээнэ.</p>
              <label className="f">
                <span className="f-l">И-мэйл</span>
                <input className="in" type="email" autoComplete="email" placeholder="name@mail.com" {...forgot.bind("email", "email")} />
                <span className="err">{forgot.errors.email}</span>
              </label>
              <p className="auth-msg" role="alert">{forgot.msg}</p>
              {btn(forgot.busy, "Холбоос илгээх")}
            </form>
          )}

          {panel === "sent" && (
            <div className={anim("sent")}>
              <div className="auth-ok">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0B0C0E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" /></svg>
              </div>
              <h1 className="auth-h">И-мэйлээ шалгана уу</h1>
              <p className="auth-sub">{sentTo} хаяг руу сэргээх холбоос илгээлээ. Ирэхгүй бол спам хавтсаа шалгах эсвэл <a href="tel:90880200" className="auth-link">9088-0200</a> руу залгана уу.</p>
              <button type="button" className="auth-btn ghost" onClick={() => show("login", "in-l")}>Нэвтрэх рүү буцах</button>
            </div>
          )}
        </div>
        <p className="auth-help">Нэвтэрч чадахгүй байна уу? <a href="tel:90880200">9088-0200</a> · <a href="mailto:registration@prime.mn">registration@prime.mn</a></p>
      </div>
    </section>
  );
}
