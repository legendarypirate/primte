"use client";

import { useState } from "react";
import { SHOW_DIVISION_EVENT } from "@/components/web/Explorer";

/* "Аль ангилал надад тохирох вэ?" — 3-question division picker on /durem/zevseg */
type Pick = "open" | "classic" | "production" | "standard";
const WHY: Record<Pick, [string, string]> = {
  open: ["Open", "Түргэн хараа, компенсатор зөвшөөрдөг цорын ганц ангилал. Дайзанд 28 хүртэл BB. Гэхдээ тоноглол өртөг өндөр."],
  classic: ["Classic", "1911 загварын буунд зориулсан ангилал. Ердөө 10 BB тул дайз солих ур чадвараа хурдан хөгжүүлнэ."],
  production: ["Production", "Продакшн листийн буу, нэмэлт тоноглолгүй. Хамгийн бага зардалтай, Tokyo Marui Glock 17 тохиромжтой."],
  standard: ["Standard", "IPSC box-д багтах, 18 BB. ДАШТ-нд хамгийн олон тамирчинтай, Hi-Capa / STI буу тохиромжтой."],
};

const QUESTIONS: { q: string; opts: [string, string][] }[] = [
  { q: "1. Улаан цэгт түргэн хараа эсвэл компенсатор ашиглах уу?", opts: [["dot", "Тийм"], ["nodot", "Үгүй"]] },
  { q: "2. Таны гар буу ямар загвар вэ?", opts: [["1911", "1911 загвар"], ["glock", "Glock төрлийн (продакшн лист)"], ["hicapa", "Hi-Capa / STI"], ["none", "Одоохондоо байхгүй"]] },
  { q: "3. Тоноглолд хэр зарцуулахад бэлэн бэ?", opts: [["low", "Аль болох бага"], ["high", "Сайжруулалтад зарцуулна"]] },
];

function decide(ans: Record<number, string>): Pick {
  if (ans[1] === "dot") return "open";
  if (ans[2] === "1911") return "classic";
  if (ans[2] === "glock") return "production";
  if (ans[2] === "hicapa") return "standard";
  return ans[3] === "low" ? "production" : "standard";
}

export default function DivisionQuiz() {
  const [step, setStep] = useState(1);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [pick, setPick] = useState<Pick | null>(null);

  const answer = (n: number, a: string) => {
    const next = { ...ans, [n]: a };
    setAns(next);
    const finished = (n === 1 && a === "dot") || (n === 2 && a !== "none") || n === 3;
    if (finished) setPick(decide(next));
    else setStep(n + 1);
  };

  const reset = () => { setAns({}); setPick(null); setStep(1); };

  return (
    <div className="quiz pop" id="div-quiz">
      <div className="quiz-head">
        <span className="quiz-kicker">3 асуулт</span>
        <h3>Аль ангилал надад тохирох вэ?</h3>
      </div>
      {!pick ? (
        <div className="quiz-q" key={step}>
          <p>{QUESTIONS[step - 1].q}</p>
          <div className="quiz-opts">
            {QUESTIONS[step - 1].opts.map(([a, label]) => (
              <button key={a} type="button" onClick={() => answer(step, a)}>{label}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className="quiz-result">
          <p>Танд тохирох ангилал:</p>
          <strong className="quiz-pick">{WHY[pick][0]}</strong>
          <span className="quiz-why">{WHY[pick][1]}</span>
          <div className="quiz-opts">
            <button type="button" className="quiz-show" onClick={() => window.dispatchEvent(new CustomEvent(SHOW_DIVISION_EVENT, { detail: pick }))}>
              Энэ ангиллыг харах
            </button>
            <button type="button" className="quiz-reset" onClick={reset}>Дахин эхлэх</button>
          </div>
        </div>
      )}
    </div>
  );
}
