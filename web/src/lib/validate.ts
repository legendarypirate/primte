/* Form validation shared by the registration modal and the login forms. */
export type Rule = "cyr" | "email" | "phone" | "login" | "pw" | "newpw" | "age" | "date" | "text";

const CYR = /^[А-ЯЁӨҮа-яёөү][А-ЯЁӨҮа-яёөү\s.\-]+$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const tomorrow = () => new Date(Date.now() + 864e5).toISOString().slice(0, 10);

/** Returns an error message, or "" when the value is valid. */
export function check(value: string, rule: Rule): string {
  const v = (value || "").trim();
  if (!v) return "Энэ талбарыг бөглөнө үү";
  if (rule === "cyr" && (!CYR.test(v) || v.split(/\s+/).length < 2)) return "Овог, нэрээ криллээр бичнэ үү (жишээ: Баатар БОЛД)";
  if (rule === "email" && !EMAIL.test(v)) return "И-мэйл хаягаа зөв оруулна уу";
  if (rule === "phone" && !/^\d{8}$/.test(v)) return "8 оронтой утасны дугаар оруулна уу";
  if (rule === "login" && !/^\d{8}$/.test(v.replace(/\s/g, "")) && !EMAIL.test(v)) return "8 оронтой утас эсвэл и-мэйл оруулна уу";
  if (rule === "pw" && v.length < 6) return "Нууц үг хэт богино байна";
  if (rule === "newpw" && v.length < 8) return "Дор хаяж 8 тэмдэгт оруулна уу";
  if (rule === "age" && !(Number(v) >= 12 && Number(v) <= 18)) return "Нас 12–18 байна";
  if (rule === "date" && v < tomorrow()) return "Маргаашаас хойших өдөр сонгоно уу";
  return "";
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
