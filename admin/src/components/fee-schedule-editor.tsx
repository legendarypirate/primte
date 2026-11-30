"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconActionButton } from "@/components/icon-action-button";
import { tugrik } from "@/lib/api";
import { cn } from "@/lib/utils";

export type FeeAudiences = {
  junior: boolean;
  student: boolean;
  official: boolean;
  activityIds: string[];
};

export type FeeWindow = {
  id: string;
  label: string;
  enabled: boolean;
  percent: number;
  until: string;
  audiences: FeeAudiences;
};

export type FeeSchedule = {
  windows: FeeWindow[];
  latePenalty: { enabled: boolean; percent: number };
};

export type ActivityOption = { id: string; name: string };

function windowId() {
  return `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function emptyAudiences(overrides: Partial<FeeAudiences> = {}): FeeAudiences {
  return {
    junior: Boolean(overrides.junior),
    student: Boolean(overrides.student),
    official: Boolean(overrides.official),
    activityIds: Array.isArray(overrides.activityIds) ? overrides.activityIds : [],
  };
}

function defaultWindow(overrides: Partial<FeeWindow> = {}): FeeWindow {
  return {
    id: overrides.id || windowId(),
    label: overrides.label || "Шинэ цонх",
    enabled: overrides.enabled ?? true,
    percent: overrides.percent ?? 10,
    until: overrides.until || "",
    audiences: emptyAudiences(overrides.audiences),
  };
}

export const emptyFeeSchedule = (): FeeSchedule => ({
  windows: [
    defaultWindow({ id: "earlyBird", label: "Early bird", enabled: false, percent: 30, until: "" }),
    defaultWindow({ id: "standard", label: "Энгийн бүртгэл", enabled: false, percent: 15, until: "" }),
  ],
  latePenalty: { enabled: false, percent: 10 },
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

function parseWindow(row: Partial<FeeWindow> | Record<string, unknown>, index: number): FeeWindow {
  const audiences = (row.audiences || {}) as Partial<FeeAudiences>;
  return {
    id: String(row.id || `window-${index + 1}`),
    label: String(row.label || `Цонх ${index + 1}`),
    enabled: Boolean(row.enabled),
    percent: toNum(row.percent, 0),
    until: toLocalInput(typeof row.until === "string" ? row.until : null),
    audiences: emptyAudiences({
      junior: Boolean(audiences.junior),
      student: Boolean(audiences.student),
      official: Boolean(audiences.official),
      activityIds: Array.isArray(audiences.activityIds) ? audiences.activityIds.map(String) : [],
    }),
  };
}

export function parseFeeSchedule(raw?: Partial<FeeSchedule> & {
  earlyBird?: Partial<FeeWindow>;
  standard?: Partial<FeeWindow>;
} | null): FeeSchedule {
  const next = emptyFeeSchedule();
  if (!raw || typeof raw !== "object") return next;
  if (Array.isArray(raw.windows)) {
    next.windows = raw.windows.map((row, index) => parseWindow(row, index));
  } else {
    const migrated: FeeWindow[] = [];
    if (raw.earlyBird) migrated.push(parseWindow({ id: "earlyBird", label: "Early bird", ...raw.earlyBird }, 0));
    if (raw.standard) migrated.push(parseWindow({ id: "standard", label: "Энгийн бүртгэл", ...raw.standard }, migrated.length));
    if (migrated.length) next.windows = migrated;
  }
  if (raw.latePenalty) {
    next.latePenalty = {
      enabled: Boolean(raw.latePenalty.enabled),
      percent: toNum(raw.latePenalty.percent, 10),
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

function AudienceCheckbox({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-primary" />
      {label}
    </label>
  );
}

export function FeeScheduleEditor({
  fee,
  closeAt,
  activities = [],
  value,
  onChange,
}: {
  fee: number;
  closeAt?: string;
  activities?: ActivityOption[];
  value: FeeSchedule;
  onChange: (next: FeeSchedule) => void;
}) {
  const lateFee = penalty(fee, value.latePenalty.percent);

  function patchWindow(index: number, patch: Partial<FeeWindow>) {
    const windows = value.windows.map((row, i) => (i === index ? { ...row, ...patch } : row));
    onChange({ ...value, windows });
  }

  function patchAudiences(index: number, patch: Partial<FeeAudiences>) {
    const row = value.windows[index];
    patchWindow(index, { audiences: { ...row.audiences, ...patch } });
  }

  function toggleActivity(index: number, activityId: string) {
    const current = value.windows[index].audiences.activityIds;
    const activityIds = current.includes(activityId)
      ? current.filter((id) => id !== activityId)
      : [...current, activityId];
    patchAudiences(index, { activityIds });
  }

  function addWindow() {
    const dated = value.windows.filter((row) => row.until);
    const lastDated = dated[dated.length - 1];
    const next = defaultWindow({
      label: `${value.windows.length + 1}-р шат`,
      percent: 20,
      until: lastDated?.until || "",
    });
    const undatedIndex = value.windows.findIndex((row) => !row.until);
    const windows = [...value.windows];
    if (undatedIndex >= 0) windows.splice(undatedIndex, 0, next);
    else windows.push(next);
    onChange({ ...value, windows });
  }

  return (
    <div className="space-y-4 md:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg text-primary">Хураамжийн цонх</h3>
          <p className="text-sm text-muted-foreground">
            Хэнд хамаарахыг checkbox-оор сонгоно. Юу ч тэмдэглээгүй бол бүх гишүүнд энэ хувь тооцогдоно.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={addWindow}>
          <Plus className="size-4" /> Цонх нэмэх
        </Button>
      </div>

      {value.windows.map((row, index) => {
        const amount = discount(fee, row.percent);
        const isLastOpen = !row.until;
        return (
          <div
            key={row.id}
            className={cn("rounded-xl border p-4 space-y-4", row.enabled ? "border-primary/40 bg-primary/5" : "border-border")}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-1">
                <Label>Нэр</Label>
                <Input
                  value={row.label}
                  onChange={(e) => patchWindow(index, { label: e.target.value })}
                  placeholder="Early bird, 2-р шат..."
                />
              </div>
              <div className="flex items-center gap-2 pt-5">
                <Toggle checked={row.enabled} onChange={(enabled) => patchWindow(index, { enabled })} />
                <IconActionButton
                  action="delete"
                  onClick={() => onChange({ ...value, windows: value.windows.filter((_, i) => i !== index) })}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Хөнгөлөлт (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={row.percent}
                  onChange={(e) => patchWindow(index, { percent: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>{isLastOpen ? "Хүртэл (хоосон = бүртгэл хаагдах)" : "Хүртэл"}</Label>
                <Input
                  type="datetime-local"
                  value={row.until}
                  onChange={(e) => patchWindow(index, { until: e.target.value })}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {row.until
                ? "Энэ огноо хүртэл бүртгүүлбэл энэ хөнгөлөлт."
                : closeAt
                  ? "Өмнөх цонх дууссанаас бүртгэл хаагдах хүртэл."
                  : "Өмнөх цонх дууссанаас хойш энэ нөхцөл ажиллана."}
            </p>
            <Amount label={`${row.percent}% хөнгөлөлттэй`} value={amount} muted={!row.enabled} />

            <div className="space-y-2">
              <Label>Хэнд</Label>
              <div className="grid gap-2 sm:grid-cols-3">
                <AudienceCheckbox
                  label="Junior"
                  checked={row.audiences.junior}
                  onChange={() => patchAudiences(index, { junior: !row.audiences.junior })}
                />
                <AudienceCheckbox
                  label="Student"
                  checked={row.audiences.student}
                  onChange={() => patchAudiences(index, { student: !row.audiences.student })}
                />
                <AudienceCheckbox
                  label="Official"
                  checked={row.audiences.official}
                  onChange={() => patchAudiences(index, { official: !row.audiences.official })}
                />
              </div>
              {activities.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {activities.map((activity) => (
                    <AudienceCheckbox
                      key={activity.id}
                      label={activity.name}
                      checked={row.audiences.activityIds.includes(activity.id)}
                      onChange={() => toggleActivity(index, activity.id)}
                    />
                  ))}
                </div>
              )}
            </div>
            {row.enabled && !row.until && index < value.windows.length - 1 && (
              <p className="text-xs text-amber-600">Хүртэл огноогүй цонх нь сүүлд тооцогдоно. Дунд нь байлгах бол огноо заана уу.</p>
            )}
          </div>
        );
      })}

      {!value.windows.length && (
        <p className="rounded-xl border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          Цонх алга. «Цонх нэмэх» дарж early bird, дунд шат, энгийн бүртгэл гэх мэт нэмнэ үү.
        </p>
      )}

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
        <Amount label={`+${value.latePenalty.percent}% нэмэгдэлтэй`} value={lateFee} muted={!value.latePenalty.enabled} />
      </div>
    </div>
  );
}
