export const CLUB_TIME_ZONE = "Asia/Ulaanbaatar";
export const CLUB_OFFSET = "+08:00";

function pad(value: number | string) {
  return String(value).padStart(2, "0");
}

function clubYear(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLUB_TIME_ZONE,
    year: "numeric",
  }).format(now);
}

function clubParts(value: Date) {
  const parts: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat("en-GB", {
    timeZone: CLUB_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(value)) {
    if (part.type !== "literal") parts[part.type] = part.value;
  }
  return parts;
}

export function parseTypedClubDateTime(raw: string, fallbackYear?: string): string | null {
  const s = String(raw || "")
    .trim()
    .replace(/,/g, " ")
    .replace(/\s+/g, " ");
  if (!s) return "";

  let match = s.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}`;

  match = s.match(/^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?$/);
  if (match) {
    const hour = match[4] != null ? pad(match[4]) : "00";
    const minute = match[5] ?? "00";
    if (Number(hour) > 23 || Number(minute) > 59) return null;
    return `${match[1]}-${pad(match[2])}-${pad(match[3])}T${hour}:${minute}`;
  }

  match = s.match(/^(\d{1,2})[.\-/](\d{1,2})(?:[.\-/](\d{4}))?(?:[ T](\d{1,2}):(\d{2}))?$/);
  if (match) {
    const year = match[3] || fallbackYear || clubYear();
    const hour = match[4] != null ? pad(match[4]) : "00";
    const minute = match[5] ?? "00";
    if (Number(hour) > 23 || Number(minute) > 59) return null;
    return `${year}-${pad(match[1])}-${pad(match[2])}T${hour}:${minute}`;
  }

  return null;
}

export function clubDateTimeInput(value?: string | null): string {
  if (!value) return "";
  const raw = String(value).trim();
  if (!raw || /^invalid date$/i.test(raw)) return "";

  const hasZone = /[zZ]|[+-]\d{2}:\d{2}$/.test(raw);
  if (!hasZone) {
    const typed = parseTypedClubDateTime(raw);
    if (typed) return typed;
  }

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "";
  const parts = clubParts(date);
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

export function clubDateTimeLabel(value?: string | null): string {
  const input = clubDateTimeInput(value);
  return input ? input.replace("T", " ").replace(/-/g, ".") : "";
}

export function clubDateTimeToIso(value?: string | null): string | null {
  if (!value) return null;
  const input = parseTypedClubDateTime(value) || clubDateTimeInput(value);
  if (!input) return null;
  return `${input}:00${CLUB_OFFSET}`;
}

export function yearFromDateTime(value?: string | null): string {
  const match = String(value || "").match(/^(\d{4})/);
  return match?.[1] || clubYear();
}
