"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconActionButton } from "@/components/icon-action-button";
import { tugrik } from "@/lib/api";
import { cn } from "@/lib/utils";

export type FeeWindow = {
  id: string;
  label: string;
  enabled: boolean;
  percent: number;
  until: string;
};

export type FeeGroup = { enabled: boolean; percent: number };

export type ActivityDiscount = {
  activityId: string;
  enabled: boolean;
  percent: number;
};

export type FeeSchedule = {
  windows: FeeWindow[];
  latePenalty: { enabled: boolean; percent: number };
  groups: {
    junior: FeeGroup;
    student: FeeGroup;
    official: FeeGroup;
  };
  activityDiscounts: ActivityDiscount[];
};

export type ActivityOption = { id: string; name: string };

function windowId() {
  return `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function defaultWindow(overrides: Partial<FeeWindow> = {}): FeeWindow {
  return {
    id: overrides.id || windowId(),
    label: overrides.label || "Шинэ цонх",
    enabled: overrides.enabled ?? true,
    percent: overrides.percent ?? 10,
    until: overrides.until || "",
  };
}

function emptyGroup(percent = 0): FeeGroup {
  return { enabled: false, percent };
}

export const emptyFeeSchedule = (): FeeSchedule => ({
  windows: [
    defaultWindow({ id: "earlyBird", label: "Early bird", enabled: false, percent: 30, until: "" }),
    defaultWindow({ id: "standard", label: "Энгийн бүртгэл", enabled: false, percent: 15, until: "" }),
  ],
  latePenalty: { enabled: false, percent: 10 },
  groups: {
    junior: emptyGroup(10),
    student: emptyGroup(0),
    official: emptyGroup(0),
  },
  activityDiscounts: [],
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
  return {
    id: String(row.id || `window-${index + 1}`),
    label: String(row.label || `Цонх ${index + 1}`),
    enabled: Boolean(row.enabled),
    percent: toNum(row.percent, 0),
    until: toLocalInput(typeof row.until === "string" ? row.until : null),
  };
}

function parseGroup(row: Partial<FeeGroup> | undefined, fallback: number): FeeGroup {
  return {
    enabled: Boolean(row?.enabled),
    percent: toNum(row?.percent, fallback),
  };
}

export function parseFeeSchedule(raw?: Partial<FeeSchedule> & {
  earlyBird?: Partial<FeeWindow>;
  standard?: Partial<FeeWindow>;
  junior?: Partial<FeeGroup>;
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
  next.groups = {
    junior: parseGroup(raw.groups?.junior || raw.junior, 10),
    student: parseGroup(raw.groups?.student, 0),
    official: parseGroup(raw.groups?.official, 0),
  };
  if (Array.isArray(raw.activityDiscounts)) {
    next.activityDiscounts = raw.activityDiscounts
      .map((row) => ({
        activityId: String(row.activityId || ""),
        enabled: row.enabled !== false,
        percent: toNum(row.percent, 0),
      }))
      .filter((row) => row.activityId);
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

const GROUP_ROWS: Array<{ key: keyof FeeSchedule["groups"]; label: string; hint: string }> = [
  { key: "junior", label: "Junior", hint: "Junior гишүүн эсвэл Junior категори" },
  { key: "student", label: "Student", hint: "Student member" },
  { key: "official", label: "Official", hint: "Official L1–L3 гишүүн" },
];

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
  const selectedActivityIds = new Set(value.activityDiscounts.map((row) => row.activityId));

  function patchWindow(index: number, patch: Partial<FeeWindow>) {
    const windows = value.windows.map((row, i) => (i === index ? { ...row, ...patch } : row));
    onChange({ ...value, windows });
  }

  function patchGroup(key: keyof FeeSchedule["groups"], patch: Partial<FeeGroup>) {
    onChange({
      ...value,
      groups: { ...value.groups, [key]: { ...value.groups[key], ...patch } },
    });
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

  function toggleActivity(activityId: string) {
    const exists = value.activityDiscounts.some((row) => row.activityId === activityId);
    onChange({
      ...value,
      activityDiscounts: exists
        ? value.activityDiscounts.filter((row) => row.activityId !== activityId)
        : [...value.activityDiscounts, { activityId, enabled: true, percent: 10 }],
    });
  }

  function patchActivity(activityId: string, patch: Partial<ActivityDiscount>) {
    onChange({
      ...value,
      activityDiscounts: value.activityDiscounts.map((row) => (
        row.activityId === activityId ? { ...row, ...patch } : row
      )),
    });
  }

  return (
    <div className="space-y-4 md:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg text-primary">Хураамжийн цонх</h3>
          <p className="text-sm text-muted-foreground">
            Хэдэн ч шат нэмж болно. Огноогоор дараална: эрт дуусах нь эхэнд, «хүртэл» хоосон бол бүртгэл хаагдах хүртэл.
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

      <div className="rounded-xl border p-4 space-y-4">
        <div>
          <div className="font-medium">Гишүүний хөнгөлөлт</div>
          <p className="text-xs text-muted-foreground">
            Цонхны дүн дээр нэмж тооцно. Junior, student, official тус бүр өөр хувьтай байж болно.
          </p>
        </div>
        <div className="space-y-3">
          {GROUP_ROWS.map((row) => {
            const group = value.groups[row.key];
            return (
              <div key={row.key} className={cn("grid gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_7rem_auto] sm:items-end", group.enabled && "border-emerald-500/40 bg-emerald-500/5")}>
                <div>
                  <div className="font-medium">{row.label}</div>
                  <p className="text-xs text-muted-foreground">{row.hint}</p>
                </div>
                <div className="space-y-1">
                  <Label>Хөнгөлөлт (%)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={group.percent}
                    onChange={(e) => patchGroup(row.key, { percent: Number(e.target.value) })}
                  />
                </div>
                <Toggle checked={group.enabled} onChange={(enabled) => patchGroup(row.key, { enabled })} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border p-4 space-y-4">
        <div>
          <div className="font-medium">Хөтөлбөрийн хөнгөлөлт</div>
          <p className="text-xs text-muted-foreground">
            Хөгжлийн хөтөлбөрөөс сонгоно. Тухайн хөтөлбөртэй гишүүнд энэ хувь тооцогдоно. Гишүүний хөнгөлөлттэй давхарвал илүү өндөр хувийг авна.
          </p>
        </div>
        {activities.length ? (
          <div className="flex flex-wrap gap-2">
            {activities.map((activity) => {
              const selected = selectedActivityIds.has(activity.id);
              return (
                <Button
                  key={activity.id}
                  type="button"
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  onClick={() => toggleActivity(activity.id)}
                >
                  {activity.name}
                </Button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Хөтөлбөр алга. Эхлээд /activities дээр нэмнэ үү.</p>
        )}
        {value.activityDiscounts.map((row) => {
          const activity = activities.find((item) => item.id === row.activityId);
          return (
            <div key={row.activityId} className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_7rem_auto] sm:items-end">
              <div>
                <div className="font-medium">{activity?.name || "Хөтөлбөр"}</div>
                <p className="text-xs text-muted-foreground">Сонгосон гишүүдийн хөтөлбөр</p>
              </div>
              <div className="space-y-1">
                <Label>Хөнгөлөлт (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={row.percent}
                  onChange={(e) => patchActivity(row.activityId, { percent: Number(e.target.value) })}
                />
              </div>
              <IconActionButton action="delete" onClick={() => toggleActivity(row.activityId)} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
