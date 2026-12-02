"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { CONFIG, GOOGLE_FORMS } from "@/lib/web/config";
import { COURSES, OPEN_COURSES } from "@/lib/web/courses";
import { check, prefersReducedMotion, tomorrow, type Rule } from "@/lib/web/validate";
import { useAuth } from "@/components/web/providers/AuthProvider";

/* ================= Бүртгэл (registration popup, 3 forms) ================= */

type Opt = { value: string; label: React.ReactNode };
type Field =
  | { kind: "input"; name: string; label: string; rule: Rule; type?: string; placeholder?: string; hint?: string;
      autoComplete?: string; inputMode?: "numeric"; min?: number; max?: number }
  | { kind: "textarea"; name: string; label: string; rule: Rule; placeholder?: string }
  | { kind: "radio"; name: string; label: string; options: Opt[]; stack?: boolean };
type Step = { title: string; fields: Field[] };
type Grp = "adult" | "trial" | "junior";

const pill = (b: string, s: string) => (<><b>{b}</b><small>{s}</small></>);
const PHONE: Field = { kind: "input", name: "phone", label: "Гар утасны дугаар", type: "tel", inputMode: "numeric", rule: "phone", autoComplete: "tel", placeholder: "8 оронтой" };
const EMAIL: Field = { kind: "input", name: "email", label: "И-мэйл хаяг", type: "email", rule: "email", autoComplete: "email", placeholder: "name@mail.com" };
const GENDER: Field = { kind: "radio", name: "gender", label: "Хүйс", options: [{ value: "Эр", label: "Эр" }, { value: "Эм", label: "Эм" }] };

// Course 1 / Course 2 use the same questions as the club's Google Form.
const STEPS: Record<Grp, Step[]> = {
  adult: [
    { title: "Танилцуулга", fields: [
      { kind: "input", name: "name", label: "Овог, НЭР", rule: "cyr", autoComplete: "name", placeholder: "Баатар БОЛД", hint: "Овгоо жижиг, нэрээ бүх үсгийг томоор, криллээр." },
      GENDER,
      { kind: "radio", name: "hand", label: "Хүчтэй гарын байрлал", options: [{ value: "Баруун", label: "Баруун" }, { value: "Солгой", label: "Солгой" }] },
    ] },
    { title: "Холбоо барих", fields: [
      PHONE,
      { ...EMAIL, hint: "Хариу мэдээлэл и-мэйлээр очно." },
      { kind: "input", name: "health", label: "Суурь өвчин, харшилтай эсэх", rule: "text", placeholder: "Байхгүй" },
    ] },
    { title: "Хуваарь ба зорилго", fields: [
      { kind: "radio", name: "slot", label: "Боломжит цаг", stack: true, options: [
        { value: "Ажлын өдрийн анги (Дав, Лха, Баа 19:00-22:00)", label: pill("Ажлын өдөр", "Дав, Лха, Баа · 19:00–22:00") },
        { value: "Амралтын өдрийн анги (Бям, Ням 18:00-22:00)", label: pill("Амралтын өдөр", "Бям, Ням · 18:00–22:00") },
        { value: "Тусгай цаг үүсгэх", label: pill("Тусгай цаг", "4+ хүний хүсэлтээр") },
      ] },
      { kind: "textarea", name: "goal", label: "Сургалтад хамрагдах зорилго", rule: "text", placeholder: "Тэмцээн, хобби, аюулгүй харьцаж сурах…" },
    ] },
  ],
  trial: [
    { title: "Танилцуулга", fields: [
      { kind: "input", name: "name", label: "Нэр", rule: "text", autoComplete: "name", placeholder: "Таны нэр" },
      PHONE,
    ] },
    { title: "Буудалт", fields: [
      { kind: "radio", name: "gun", label: "Бууны төрөл", options: [
        { value: "Хийн гар буу (GBB) 100,000₮", label: pill("Гар буу", "100,000₮") },
        { value: "Карабин (GBB) 150,000₮", label: pill("Карабин", "150,000₮") },
      ] },
      { kind: "radio", name: "people", label: "Хүний тоо", options: ["1", "2", "3", "4"].map((v) => ({ value: v, label: v })) },
      { kind: "input", name: "date", label: "Хүссэн өдөр", type: "date", rule: "date", hint: "24 цагийн өмнө баталгаажуулна." },
    ] },
  ],
  junior: [
    { title: "Хүүхдийн мэдээлэл", fields: [
      { kind: "input", name: "child", label: "Хүүхдийн овог, нэр", rule: "cyr", placeholder: "Баатар ТЭМҮҮЛЭН" },
      { kind: "input", name: "age", label: "Нас", type: "number", inputMode: "numeric", min: 12, max: 18, rule: "age", placeholder: "12–18" },
      GENDER,
    ] },
    { title: "Эцэг эх / асран хамгаалагч", fields: [
      { kind: "input", name: "name", label: "Нэр", rule: "text", autoComplete: "name" },
      { ...PHONE, label: "Утасны дугаар" },
      EMAIL,
    ] },
    { title: "Эрүүл мэнд", fields: [
      { kind: "input", name: "health", label: "Хүүхэд суурь өвчин, харшилтай эсэх", rule: "text", placeholder: "Байхгүй" },
    ] },
  ],
};

const GROUP: Record<string, Grp> = { c1: "adult", c2: "adult", trial: "trial", junior: "junior" };
const NOTES: Record<string, string> = {
  c1: "Клубын Course 1 бүртгэлийн маягттай ижил асуултууд. Төлбөр 370,000₮ (Course 1 + 2 хамт 650,000₮).",
  c2: "Course 1 төгссөн байх шаардлагатай. Өөрийн хэрэгсэлтэй хамрагдана. Төлбөр 370,000₮.",
  trial: "12-оос дээш насны хүн бүрт нээлттэй. 100 ширхэг сум, 30–60 минут.",
  junior: "12–18 насны хүүхдийг эцэг эх нь бүртгүүлнэ. Шинэ ангийн хуваарийг и-мэйл, утсаар илгээнэ.",
};

const Bank = ({ ref_ }: { ref_: string }) => (
  <>
    <b>Худалдаа хөгжлийн банк 800056500</b><br />Данс эзэмшигч: Прайм Буудлагын Академи<br />Гүйлгээний утга: <b>{ref_}</b>
  </>
);

function doneSteps(id: string, d: Record<string, string>): React.ReactNode[] {
  const ph = d.phone || "";
  switch (id) {
    case "c1": return [
      <>Төлбөр <b>370,000₮</b> шилжүүлнэ (Course 1 + 2 хамт 650,000₮).<br /><Bank ref_={`${ph}, course1`} /></>,
      <>Иргэний үнэмлэхний болон оршин суугаа хаягийн цахим лавлагаа (E-Mongolia, PDF), 3×4 цээж зургаа <b>registration@prime.mn</b> руу илгээнэ.</>,
      <><b>9088-0200</b> руу мэдэгдэхэд ажилтан хуваарийг утсаар баталгаажуулна.</>,
    ];
    case "c2": return [
      <>Төлбөр <b>370,000₮</b> шилжүүлнэ.<br /><Bank ref_={`${ph}, course2`} /></>,
      <>Цусны бүлгийн тодорхойлолт болон А-33 маягтын эмнэлгийн хуудсыг <b>registration@prime.mn</b> руу илгээж, эх хувийг авчирна.</>,
      <>Өөрийн хэрэгсэлтэй ирнэ. Ажилтан хуваарийг утсаар баталгаажуулна.</>,
    ];
    case "trial": return [
      <>Бид <b>{ph}</b> дугаарт холбогдож цагийг баталгаажуулна (24 цагийн өмнө).</>,
      <>Төлбөрөө шилжүүлнэ.<br /><Bank ref_={`${ph}, trial`} /></>,
      <>Асуух зүйл байвал <b>9088-0200</b>.</>,
    ];
    case "junior": return [
      <>Шинэ ангийн хуваарийг <b>{d.email || ""}</b> болон утсаар илгээнэ. 1–2 сар хүлээгдэж болно.</>,
      <>Хуваарь тохирвол эхний сарын төлбөрийг шилжүүлснээр бүртгэл баталгаажна.</>,
      <>Хичээлийн эхний өдөр төрсний гэрчилгээ, цээж зураг, төлөөлөгчийн лавлагаатайгаа ирж гэрээ байгуулна.</>,
    ];
    default: return [];
  }
}

export default function RegisterModal({ initialCourse, onClosed }: { initialCourse: string; onClosed: () => void }) {
  const { addReg } = useAuth();
  const [course, setCourse] = useState(OPEN_COURSES.some((c) => c.id === initialCourse) ? initialCourse : "trial");
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<"" | "next" | "back">("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [agree, setAgree] = useState(false);
  const [agreeErr, setAgreeErr] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ title: string; name: string; steps: React.ReactNode[] } | null>(null);
  const [closing, setClosing] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);

  const grp = GROUP[course];
  const steps = STEPS[grp];
  const N = steps.length;
  const cur = steps[step - 1];
  const key = (name: string) => `${grp}.${name}`;

  // open: lock scroll, remember focus, focus first field
  useEffect(() => {
    lastFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => stepRef.current?.querySelector<HTMLElement>("input:not([type=radio])")?.focus(), 80);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, []);

  const close = () => {
    if (closing) return;
    if (prefersReducedMotion()) return onClosed();
    setClosing(true);
    setTimeout(onClosed, 220);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const go = (n: number, d: "next" | "back" | "") => {
    setStep(Math.max(1, Math.min(n, N)));
    setDir(d);
    boxRef.current?.scrollTo({ top: 0 });
    if (d) setTimeout(() => stepRef.current?.querySelector<HTMLElement>("input:not([type=radio]):not([type=checkbox]),textarea")?.focus({ preventScroll: true }), 80);
  };

  const changeCourse = (id: string) => {
    setCourse(id);
    setErrors({});
    setStep(1);
    setDir("");
  };

  const set = (name: string, v: string) => setValues((s) => ({ ...s, [key(name)]: v }));

  /** validates current step; returns the name of the first bad field */
  const validateStep = () => {
    const next: Record<string, string> = { ...errors };
    let first: string | null = null;
    for (const f of cur.fields) {
      const v = values[key(f.name)] || "";
      const msg = f.kind === "radio" ? (v ? "" : "Нэгийг сонгоно уу") : check(v, f.rule);
      next[key(f.name)] = msg;
      if (msg && !first) first = f.name;
    }
    setErrors(next);
    if (first) stepRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return first;
  };

  const onNext = () => {
    if (validateStep()) return;
    go(step + 1, "next");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < N) return onNext();
    const bad = validateStep();
    setAgreeErr(agree ? "" : "Үргэлжлүүлэхийн тулд зөвшөөрнө үү");
    if (bad) return;
    if (!agree) return document.getElementById("f-agree")?.focus();

    const c = COURSES.find((x) => x.id === course)!;
    const data: Record<string, string> = { course: c.title };
    steps.flatMap((s) => s.fields).forEach((f) => { data[f.name] = (values[key(f.name)] || "").trim(); });
    data.created_at = new Date().toISOString();

    setSending(true);
    try {
      const gf = GOOGLE_FORMS[course];
      if (gf && Object.values(gf.entries).every(Boolean)) {
        const body = new URLSearchParams();
        Object.entries(gf.entries).forEach(([k, entry]) => body.append(entry, data[k] || ""));
        await fetch(gf.action, { method: "POST", mode: "no-cors", body });
      } else if (CONFIG.REGISTRATION_ENDPOINT) {
        await fetch(CONFIG.REGISTRATION_ENDPOINT, {
          method: "POST", mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(data),
        });
      }
      addReg(c.title);
      setDone({ title: c.title, name: data.name || "", steps: doneSteps(course, data) });
      boxRef.current?.scrollTo({ top: 0 });
    } catch {
      setAgreeErr("Илгээж чадсангүй. Дахин оролдоно уу, эсвэл 9088-0200 руу залгана уу.");
    } finally {
      setSending(false);
    }
  };

  const renderField = (f: Field) => {
    const k = key(f.name);
    const err = errors[k] || "";
    const v = values[k] || "";
    if (f.kind === "radio") {
      return (
        <fieldset key={k} className={`f${err ? " bad" : ""}`}>
          <legend className="f-l">{f.label}</legend>
          <div className={`pills${f.stack ? " stack" : ""}`}>
            {f.options.map((o) => (
              <label key={o.value}>
                <input type="radio" name={f.name} value={o.value} checked={v === o.value}
                  onChange={() => { set(f.name, o.value); setErrors((e) => ({ ...e, [k]: "" })); }} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          <span className="err">{err}</span>
        </fieldset>
      );
    }
    const common = {
      className: "in", name: f.name, value: v, placeholder: f.placeholder,
      "aria-invalid": err ? (true as const) : undefined,
    };
    return (
      <label key={k} className="f">
        <span className="f-l">{f.label}</span>
        {f.kind === "textarea" ? (
          <textarea {...common} rows={2} onChange={(e) => set(f.name, e.target.value)} />
        ) : (
          <input {...common} type={f.type} inputMode={f.inputMode} autoComplete={f.autoComplete}
            min={f.type === "date" ? tomorrow() : f.min} max={f.max} maxLength={f.type === "tel" ? 8 : undefined}
            onChange={(e) => set(f.name, f.type === "tel" ? e.target.value.replace(/\D/g, "").slice(0, 8) : e.target.value)} />
        )}
        {"hint" in f && f.hint && <small className="f-h">{f.hint}</small>}
        <span className="err">{err}</span>
      </label>
    );
  };

  return (
    <div className={`reg-overlay fade${closing ? " closing" : ""}`} onClick={(e) => e.target === e.currentTarget && close()}
      style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(5,6,8,.74)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, boxSizing: "border-box" }}>
      <div ref={boxRef} className="modal reg-box" role="dialog" aria-modal="true" aria-labelledby="reg-title">
        <div className="reg-top">
          <div className="reg-head">
            <span className="reg-kicker">{done ? "Дууслаа" : `Алхам ${step} / ${N}`}</span>
            <h2 id="reg-title">Сургалтын бүртгэл</h2>
          </div>
          <button type="button" aria-label="Хаах" className="reg-x" onClick={close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8E9EC" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div className="reg-progress" aria-hidden="true"><span style={{ width: `${done ? 100 : (step / N) * 100}%` }} /></div>

        {!done ? (
          <form className="reg-form" noValidate onSubmit={onSubmit}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "TEXTAREA" && step < N) { e.preventDefault(); onNext(); }
            }}>
            {step === 1 && (
              <div className="course-pick">
                <label className="sr-only" htmlFor="f-course">Сургалт</label>
                <select className="in in-sm" id="f-course" name="course" value={course} onChange={(e) => changeCourse(e.target.value)}>
                  {OPEN_COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
                <p className="reg-note">{NOTES[course]}</p>
              </div>
            )}

            <div className="grp">
              <div ref={stepRef} key={`${grp}-${step}`} className={`step${dir && !prefersReducedMotion() ? (dir === "back" ? " in-l" : " in-r") : ""}`}>
                <h3 className="step-t">{cur.title}</h3>
                {cur.fields.map(renderField)}
              </div>
            </div>

            {step === N && (
              <div className="final-only">
                <label className="agree">
                  <input type="checkbox" id="f-agree" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (e.target.checked) setAgreeErr(""); }} />
                  <span>Аюулгүй ажиллагааны үндсэн дүрмийг дагаж мөрдөхийг зөвшөөрч байна.</span>
                </label>
                <span className="err">{agreeErr}</span>
              </div>
            )}

            <div className="reg-nav">
              {step > 1 && <button type="button" className="reg-back" onClick={() => go(step - 1, "back")}>Буцах</button>}
              {step < N ? (
                <button type="button" className="btn-y reg-next" onClick={onNext}>Үргэлжлүүлэх</button>
              ) : (
                <button type="submit" className="btn-y reg-next" disabled={sending}>{sending ? "Илгээж байна…" : "Бүртгүүлэх"}</button>
              )}
            </div>
          </form>
        ) : (
          <div className="reg-done grp-in" role="status">
            <div className="done-ic">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#D8AE4A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </div>
            <h3>Бүртгэл хүлээж авлаа!</h3>
            <p>{done.name}, таны <b style={{ color: "#fff" }}>{done.title}</b> бүртгэлийг хүлээн авлаа. Дараагийн алхмууд:</p>
            <div className="done-steps">
              {done.steps.map((s, i) => (
                <Fragment key={i}>
                  <div className="st"><span className="n">{i + 1}</span><span>{s}</span></div>
                </Fragment>
              ))}
            </div>
            <button type="button" className="reg-close-btn" onClick={close}>Хаах</button>
          </div>
        )}
      </div>
    </div>
  );
}
