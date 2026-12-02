/* Тохиргоо — settings come from .env.local (see .env.example). */
export const CONFIG = {
  /** Registration forms are POSTed here (Apps Script / n8n / Make webhook). Empty = confirm on screen only. */
  REGISTRATION_ENDPOINT: process.env.NEXT_PUBLIC_REGISTRATION_ENDPOINT ?? "",
  /** Club login API. Empty = demo mode (any password works, nothing is stored server-side). */
  AUTH_ENDPOINT: process.env.NEXT_PUBLIC_AUTH_ENDPOINT ?? "",
  /** Hero slideshow interval. */
  SLIDE_MS: 5000,
};

/* Google Form руу шууд илгээх (заавал биш):
   Fill in the club Google Form "entry.XXXXXXX" ids below to send registrations
   straight into their existing Google Form / Sheet. */
export const GOOGLE_FORMS: Record<string, { action: string; entries: Record<string, string> }> = {
  c1: {
    action:
      "https://docs.google.com/forms/d/e/1FAIpQLSfEnh6dDR2eRoaXt_A0VgloGBa8we5DVJtajhsw3KZghs7amw/formResponse",
    entries: { name: "", gender: "", hand: "", health: "", email: "", phone: "", slot: "", goal: "" },
  },
  // c2, trial, junior: add with the same shape
};

export const G = "#D8AE4A";
