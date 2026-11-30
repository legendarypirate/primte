"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { tugrik } from "@/lib/api";
import { cn } from "@/lib/utils";

export type FeeSchedule = {
  earlyBird: { enabled: boolean; percent: number; until: string };
  standard: { enabled: boolean; percent: number };
  latePenalty: { enabled: boolean; percent: number };
  junior: { enabled: boolean; percent: number };
};

export const emptyFeeSchedule = (): FeeSchedule => ({
  earlyBird: { enabled: false, percent: 30, until: "" },
  standard: { enabled: false, percent: 15 },
  latePenalty: { enabled: false, percent: 10 },
  junior: { enabled: false, percent: 20 },
});

function toNum(value: unknown, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function toLocalInput(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value).slice(0, 16);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function parseFeeSchedule(raw?: Partial<FeeSchedule> | null): FeeSchedule {
  const next = emptyFeeSchedule();
  if (!raw || typeof raw !== "object") return next;
  if (raw.earlyBird) {
    next.earlyBird = {
      enabled: Boolean(raw.earlyBird.enabled),
      percent: toNum(raw.earlyBird.percent, 30),
      until: toLocalInput(raw.earlyBird.until),
    };
  }
  if (raw.standard) {
    next.standard = {
      enabled: Boolean(raw.standard.enabled),
      percent: toNum(raw.standard.percent, 15),
    };
  }
  if (raw.latePenalty) {
    next.latePenalty = {
      enabled: Boolean(raw.latePenalty.enabled),
      percent: toNum(raw.latePenalty.percent, 10),
    };
  }
  if (raw.junior) {
    next.junior = {
      enabled: Boolean(raw.junior.enabled),
      percent: toNum(raw.junior.percent, 20),
    };
  }
  return next;
}

function discount(base: number, percent: number) {
  return Math.max(0, Math.round(base * (1 - Math.max(0, percent) / 100)));
}

function penalty(base: number, percent: number) {
  return Math.round(base * (1 + Math.max(0, percent) / 100));
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "h-7 rounded-full px-3 text-xs font-semibold transition-colors",
        checked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      )}
    >
      {checked ? "Идэвхтэй" : "Идэвхгүй"}
    </button>
  );
}

function Amount({ label, value, muted }: { label: string; value: number; muted?: boolean }) {
  return (
    <div className={cn("rounded-lg border px-3 py-2", muted && "opacity-50")}>
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="font-heading text-lg text-primary">{tugrik(value)}</div>
    </div>
  );
}

export function FeeScheduleEditor({
  fee,
  closeAt,
  value,
  onChange,
}: {
  fee: number;
  closeAt?: string;
  value: FeeSchedule;
  onChange: (next: FeeSchedule) => void;
}) {
  const earlyFee = discount(fee, value.earlyBird.percent);
  const standardFee = discount(fee, value.standard.percent);
  const lateFee = penalty(fee, value.latePenalty.percent);
  const juniorOf = (amount: number) => (
    value.junior.enabled ? discount(amount, value.junior.percent) : amount
  );

  return (
    <div className="space-y-4 md:col-span-2">
      <div>
        <h3 className="font-heading text-lg text-primary">Хураамжийн цонх</h3>
        <p className="text-sm text-muted-foreground">
          Early bird, энгийн бүртгэл, хоцорсон пеналти, junior хөнгөлөлтийг нэг тэмцээн дээр тохируулна. Junior нь тухайн цонхны дүн дээр нэмж тооцогдоно.
        </p>
      </div>

      <div className={cn("rounded-xl border p-4 space-y-4", value.earlyBird.enabled ? "border-primary/40 bg-primary/5" : "border-border")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-medium">Early bird</div>
            <p className="text-xs text-muted-foreground">Энэ хугацаанд бүртгүүлбэл хөнгөлөлт</p>
          </div>
          <Toggle
            checked={value.earlyBird.enabled}
            onChange={(enabled) => onChange({ ...value, earlyBird: { ...value.earlyBird, enabled } })}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label>Хөнгөлөлт (%)</Label>
            <Input
              type="number"
              min={0}
              max={100}
              value={value.earlyBird.percent}
              onChange={(e) => onChange({
                ...value,
                earlyBird: { ...value.earlyBird, percent: Number(e.target.value) },
              })}
            />
          </div>
          <div className="space-y-1">
            <Label>Хүртэл</Label>
            <Input
              type="datetime-local"
              value={value.earlyBird.until}
              onChange={(e) => onChange({
                ...value,
                earlyBird: { ...value.earlyBird, until: e.target.value },
              })}
            />
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Amount label={`${value.earlyBird.percent}% хөнгөлөлттэй`} value={earlyFee} muted={!value.earlyBird.enabled} />
          <Amount label="Junior-той" value={juniorOf(earlyFee)} muted={!value.earlyBird.enabled || !value.junior.enabled} />
        </div>
        {value.earlyBird.enabled && !value.earlyBird.until && (
          <p className="text-xs text-amber-600">Хүртэл огноогоо заана уу. Хоосон бол early bird ажиллахгүй.</p>
        )}
      </div>

      <div className={cn("rounded-xl border p-4 space-y-4", value.standard.enabled ? "border-primary/40 bg-primary/5" : "border-border")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-medium">Энгийн бүртгэл</div>
            <p className="text-xs text-muted-foreground">
              Early bird дууссанаас {closeAt ? "бүртгэл хаагдах хүртэл" : "бүртгэл нээлттэй хугацаанд"}
            </p>
          </div>
          <Toggle
            checked={value.standard.enabled}
            onChange={(enabled) => onChange({ ...value, standard: { ...value.standard, enabled } })}
          />
        </div>
        <div className="space-y-1 max-w-xs">
          <Label>Хөнгөлөлт (%)</Label>
          <Input
            type="number"
            min={0}
            max={100}
            value={value.standard.percent}
            onChange={(e) => onChange({
              ...value,
              standard: { ...value.standard, percent: Number(e.target.value) },
            })}
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Amount label={`${value.standard.percent}% хөнгөлөлттэй`} value={standardFee} muted={!value.standard.enabled} />
          <Amount label="Junior-той" value={juniorOf(standardFee)} muted={!value.standard.enabled || !value.junior.enabled} />
        </div>
      </div>

      <div className={cn("rounded-xl border p-4 space-y-4", value.latePenalty.enabled ? "border-amber-500/40 bg-amber-500/5" : "border-border")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-medium">Хоцорсон бүртгэл</div>
            <p className="text-xs text-muted-foreground">Бүртгэл хаагдсаны дараа нэмэгдэх пеналти</p>
          </div>
          <Toggle
            checked={value.latePenalty.enabled}
            onChange={(enabled) => onChange({ ...value, latePenalty: { ...value.latePenalty, enabled } })}
          />
        </div>
        <div className="space-y-1 max-w-xs">
          <Label>Пеналти (%)</Label>
          <Input
            type="number"
            min={0}
            max={100}
            value={value.latePenalty.percent}
            onChange={(e) => onChange({
              ...value,
              latePenalty: { ...value.latePenalty, percent: Number(e.target.value) },
            })}
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Amount label={`+${value.latePenalty.percent}% нэмэгдэлтэй`} value={lateFee} muted={!value.latePenalty.enabled} />
          <Amount label="Junior-той" value={juniorOf(lateFee)} muted={!value.latePenalty.enabled || !value.junior.enabled} />
        </div>
      </div>

      <div className={cn("rounded-xl border p-4 space-y-4", value.junior.enabled ? "border-emerald-500/40 bg-emerald-500/5" : "border-border")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-medium">Junior хөнгөлөлт</div>
            <p className="text-xs text-muted-foreground">Junior гишүүн эсвэл Junior категори дээр нэмэлт хөнгөлөлт</p>
          </div>
          <Toggle
            checked={value.junior.enabled}
            onChange={(enabled) => onChange({ ...value, junior: { ...value.junior, enabled } })}
          />
        </div>
        <div className="space-y-1 max-w-xs">
          <Label>Хөнгөлөлт (%)</Label>
          <Input
            type="number"
            min={0}
            max={100}
            value={value.junior.percent}
            onChange={(e) => onChange({
              ...value,
              junior: { ...value.junior, percent: Number(e.target.value) },
            })}
          />
        </div>
      </div>
    </div>
  );
}
