"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Trophy } from "lucide-react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MatchTypeDisciplineIcons } from "@/components/match-type-discipline-icons";
import { api } from "@/lib/api";
import { clubDateTimeInput, clubDateTimeLabel } from "@/lib/club-time";
import { ActionCell, IconActionButton } from "@/components/icon-action-button";
import { DataTable, FilterField, StatusBadge, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { FieldSelect } from "@/components/field-select";
import { FormDrawer } from "@/components/form-drawer";
import { DatePicker } from "@/components/date-picker";
import { cn } from "@/lib/utils";

type MatchType = { id: string; name: string };

type CompetitionLevel = { id: string; name: string; rank?: number; sortOrder?: number };

type Competition = {
  id: string;
  title: string;
  subtitle?: string;
  eventDate?: string;
  eventEndDate?: string;
  registrationCloseAt?: string;
  location?: string;
  capacity: number;
  fee: number;
  status: string;
  published?: boolean;
  joined?: number;
  level?: string;
  competitionLevelId?: string;
  competitionLevel?: CompetitionLevel | null;
  matchTypeId?: string;
  matchTypeIds?: string[];
  matchTypes?: MatchType[];
  stageCount?: number;
};

const empty = { title: "", eventDate: "", location: "", capacity: 50, fee: 250000, competitionLevelId: "" };

function competitionHasMatchType(c: Competition, matchTypeId: string) {
  if (c.matchTypeIds?.includes(matchTypeId)) return true;
  if (c.matchTypeId === matchTypeId) return true;
  return Boolean(c.matchTypes?.some((type) => type.id === matchTypeId));
}

function competitionHasAnyMatchType(c: Competition, ids: string[]) {
  if (!ids.length) return true;
  return ids.some((id) => competitionHasMatchType(c, id));
}

function competitionHasAnyLevel(c: Competition, ids: string[]) {
  if (!ids.length) return true;
  return ids.some((id) => c.competitionLevelId === id || c.competitionLevel?.id === id || c.level === id);
}

function competitionTypeNames(c: Competition) {
  const names = (c.matchTypes || []).map((type) => type.name).filter(Boolean);
  if (names.length) return names;
  const subtitle = c.subtitle?.trim();
  return subtitle ? [subtitle] : [];
}

function competitionTypeLabel(c: Competition) {
  return competitionTypeNames(c).join(" · ");
}

const CLUB_TZ = "Asia/Ulaanbaatar";

function clubDateKey(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLUB_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

function normalizeEventDay(value: unknown) {
  const raw = String(value || "").trim();
  if (!raw) return null;
  const dateOnly = raw.match(/^(\d{4}-\d{2}-\d{2})/);
  if (dateOnly) return dateOnly[1];
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  return clubDateKey(parsed);
}

function competitionLastEventDay(c: Competition) {
  return normalizeEventDay(c.eventEndDate || c.eventDate);
}

function formatListEventDay(value?: string) {
  const day = normalizeEventDay(value);
  return day ? day.replace(/-/g, ".") : "—";
}

function clubDayDiff(fromDay: string, toDay: string) {
  const fromMs = new Date(`${fromDay}T12:00:00+08:00`).getTime();
  const toMs = new Date(`${toDay}T12:00:00+08:00`).getTime();
  return Math.round((toMs - fromMs) / 86_400_000);
}

function eventStartDaysLeftLabel(c: Competition) {
  const start = normalizeEventDay(c.eventDate);
  if (!start) return null;
  const days = clubDayDiff(clubDateKey(), start);
  if (days < 0) return null;
  if (days === 0) return "Өнөөдөр эхлэнэ";
  return `${days} өдөр үлдсэн`;
}

function registrationCloseDaysLeftLabel(c: Competition) {
  const input = clubDateTimeInput(c.registrationCloseAt);
  if (!input) return null;
  const closeDay = input.slice(0, 10);
  const days = clubDayDiff(clubDateKey(), closeDay);
  if (days < 0) return null;
  if (days === 0) return "Өнөөдөр хаагдана";
  return `${days} өдөр үлдсэн`;
}

/** Event finished before today (club calendar). */
function competitionIsPast(c: Competition) {
  const last = competitionLastEventDay(c);
  if (last) return last < clubDateKey();
  return c.status === "past";
}

/** Published competitions that have not finished yet (by date / status). */
function competitionIsUpcoming(c: Competition) {
  return c.published !== false && !competitionIsPast(c);
}

function CompetitionListStatusBadge({ competition: c }: { competition: Competition }) {
  if (competitionIsPast(c)) {
    return (
      <span className="rounded-full bg-slate-500/15 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
        Дууссан
      </span>
    );
  }
  if (c.published === false) {
    return <StatusBadge active={false} inactiveLabel="Ноорог" />;
  }
  return <StatusBadge active activeLabel="Нийтэлсэн" inactiveLabel="Ноорог" />;
}

function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
}

const ROMANS = ["", "I", "II", "III", "IV", "V"];

function shortLevelName(name: string) {
  const trimmed = name.trim();
  const roman = trimmed.match(/^level\s*(I{1,3}|IV|V)$/i);
  if (roman) return roman[1].toUpperCase();
  const numbered = trimmed.match(/^level\s*([1-5])$/i);
  if (numbered) return ROMANS[Number(numbered[1])];
  return trimmed;
}

function FilterChips({
  options,
  value,
  onChange,
}: {
  options: { id: string; name: string }[];
  value: string[];
  onChange: (ids: string[]) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {options.map((option) => {
        const active = value.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(toggleId(value, option.id))}
            className={cn(
              "h-8 whitespace-nowrap rounded-md px-2.5 text-xs transition-colors",
              active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  );
}

export default function CompetitionsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Competition[]>([]);
  const [levels, setLevels] = useState<CompetitionLevel[]>([]);
  const [matchTypes, setMatchTypes] = useState<MatchType[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("upcoming");
  const [matchTypeIds, setMatchTypeIds] = useState<string[]>([]);
  const [levelIds, setLevelIds] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await api<{ competitions: Competition[] }>("/api/admin/competitions");
    setItems(data.competitions);
  }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);
  useEffect(() => {
    api<{ competitionLevels?: CompetitionLevel[]; matchTypes?: MatchType[] }>("/api/admin/lookups")
      .then((data) => {
        setLevels(data.competitionLevels || []);
        setMatchTypes(data.matchTypes || []);
      })
      .catch(() => {});
  }, []);

  const usedLevels = useMemo(() => {
    const byId = new Map(levels.map((level) => [level.id, level]));
    const seen = new Map<string, CompetitionLevel>();
    for (const c of items) {
      const id = c.competitionLevelId || c.competitionLevel?.id;
      const name = c.competitionLevel?.name || c.level;
      if (!id && !name) continue;
      const key = id || name!;
      if (seen.has(key)) continue;
      const fromLookup = id ? byId.get(id) : undefined;
      seen.set(key, {
        id: key,
        name: fromLookup?.name || name || key,
        rank: fromLookup?.rank ?? c.competitionLevel?.rank,
        sortOrder: fromLookup?.sortOrder ?? c.competitionLevel?.sortOrder,
      });
    }
    return [...seen.values()].sort(
      (a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99) || (a.rank ?? 99) - (b.rank ?? 99) || a.name.localeCompare(b.name)
    );
  }, [items, levels]);

  useEffect(() => {
    const valid = new Set(usedLevels.map((level) => level.id));
    setLevelIds((current) => {
      const next = current.filter((id) => valid.has(id));
      return next.length === current.length ? current : next;
    });
  }, [usedLevels]);

  const filtered = useMemo(() => {
    const list = items.filter((c) => {
      const visibility =
        status === "draft" ? c.published === false
        : status === "published" ? c.published !== false
        : status === "upcoming" ? competitionIsUpcoming(c)
        : status === "past" ? competitionIsPast(c)
        : !status || c.status === status;
      return (
        visibility
        && competitionHasAnyMatchType(c, matchTypeIds)
        && competitionHasAnyLevel(c, levelIds)
        && matchesQuery(query, [c.title, c.subtitle, competitionTypeLabel(c), c.level, c.location, c.status, c.eventDate])
      );
    });
    list.sort((a, b) => {
      const da = normalizeEventDay(a.eventDate) || "";
      const db = normalizeEventDay(b.eventDate) || "";
      if (da && db) return db.localeCompare(da);
      if (db) return 1;
      if (da) return -1;
      return a.title.localeCompare(b.title, "mn");
    });
    return list;
  }, [items, query, status, matchTypeIds, levelIds]);
  const table = useClientTable(filtered, { resetKey: `${query}|${status}|${matchTypeIds.join(",")}|${levelIds.join(",")}` });
  const hasFilters = Boolean(
    (status && status !== "upcoming") || matchTypeIds.length || levelIds.length || query.trim(),
  );

  function close() {
    setOpen(false);
    setForm(empty);
  }

  async function create() {
    if (!form.title.trim()) return toast.error("Нэр оруулна уу.");
    setSaving(true);
    try {
      const data = await api<{ competition: Competition }>("/api/admin/competitions", {
        method: "POST",
        body: JSON.stringify(form),
      });
      toast.success("Ноорог үүсгэлээ. Нийтэлсний дараа апп дээр харагдана.");
      close();
      router.push(`/competitions/${data.competition.id}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Тэмцээн</h1>
        <Button onClick={() => { setForm(empty); setOpen(true); }}>
          <Plus className="size-4" /> Шинэ тэмцээн
        </Button>
      </div>
      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Нэр, байршил..."
        unit="тэмцээн"
        total={table.total}
        page={table.page}
        pageCount={table.pageCount}
        onPageChange={table.setPage}
        pageSize={table.pageSize}
        onPageSizeChange={table.setPageSize}
        hasActiveFilters={hasFilters}
        onClear={() => {
          setStatus("upcoming");
          setMatchTypeIds([]);
          setLevelIds([]);
          setQuery("");
        }}
        filters={
          <>
            <FilterField label="Төлөв" className="w-36">
              <FieldSelect value={status} onChange={setStatus}>
                <option value="upcoming">Удахгүй болох</option>
                <option value="">Бүх төлөв</option>
                <option value="draft">Ноорог</option>
                <option value="published">Нийтэлсэн</option>
                <option value="past">Дууссан</option>
              </FieldSelect>
            </FilterField>
            {matchTypes.length > 0 && (
              <FilterField label="Төрөл" className="min-w-0 flex-row items-center gap-2">
                <FilterChips options={matchTypes} value={matchTypeIds} onChange={setMatchTypeIds} />
              </FilterField>
            )}
            {usedLevels.length > 0 && (
              <FilterField label="Түвшин" className="min-w-0 flex-row items-center gap-2">
                <FilterChips
                  options={usedLevels.map((level) => ({ id: level.id, name: shortLevelName(level.name) }))}
                  value={levelIds}
                  onChange={setLevelIds}
                />
              </FilterField>
            )}
          </>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Төлөв</TableHead>
              <TableHead>Нэр</TableHead>
              <TableHead>Төрөл</TableHead>
              <TableHead>Түвшин</TableHead>
              <TableHead className="whitespace-nowrap">Бүртгэл хаагдах огноо</TableHead>
              <TableHead className="whitespace-nowrap">Тэмцээн эхлэх огноо</TableHead>
              <TableHead>Оролцогч</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((c) => {
              const showDayCounters = status === "upcoming" || status === "";
              const regDaysLeft = showDayCounters ? registrationCloseDaysLeftLabel(c) : null;
              const eventDaysLeft = showDayCounters ? eventStartDaysLeftLabel(c) : null;
              return (
              <TableRow key={c.id}>
                <TableCell>
                  <CompetitionListStatusBadge competition={c} />
                </TableCell>
                <TableCell>
                  <Link
                    href={`/competitions/${c.id}`}
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    {c.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <MatchTypeDisciplineIcons names={competitionTypeNames(c)} />
                </TableCell>
                <TableCell>{c.level || "—"}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  <div>{clubDateTimeLabel(c.registrationCloseAt) || "—"}</div>
                  {regDaysLeft ? (
                    <div className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">{regDaysLeft}</div>
                  ) : null}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  <div>{formatListEventDay(c.eventDate)}</div>
                  {eventDaysLeft ? (
                    <div className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                      {eventDaysLeft}
                    </div>
                  ) : null}
                </TableCell>
                <TableCell>{c.joined || 0}/{c.capacity}</TableCell>
                <TableCell>
                  <ActionCell>
                    <Link
                      href={`/competitions/${c.id}/scoring`}
                      title="Оноо & үр дүн"
                      className={buttonVariants({ variant: "ghost", size: "icon" })}
                    >
                      <Trophy className="size-4 text-amber-500" />
                    </Link>
                    <IconActionButton
                      action="delete"
                      onClick={async () => {
                        if (!confirm("Устгах уу?")) return;
                        await api(`/api/admin/competitions/${c.id}`, { method: "DELETE" });
                        load();
                      }}
                    />
                  </ActionCell>
                </TableCell>
              </TableRow>
            );
            })}
            {table.visible.length === 0 && <TableEmpty colSpan={8}>Тэмцээн алга.</TableEmpty>}
          </TableBody>
        </Table>
      </DataTable>

      <FormDrawer
        open={open}
        onOpenChange={(next) => { if (!next) close(); else setOpen(true); }}
        title="Шинэ тэмцээн"
        description="Ноорог болж үүснэ. Нийтэлсний дараа апп дээр харагдана."
        footer={
          <>
            <Button variant="outline" onClick={close}>Болих</Button>
            <Button onClick={create} disabled={saving || !form.title.trim()}>
              {saving ? "Үүсгэж байна..." : "Ноорог үүсгэх"}
            </Button>
          </>
        }
      >
        <div className="space-y-1"><Label>Нэр</Label><Input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div className="space-y-1">
          <Label>Түвшин</Label>
          <FieldSelect value={form.competitionLevelId} onChange={(competitionLevelId) => setForm({ ...form, competitionLevelId })}>
            <option value="">— Сонгох</option>
            {levels.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </FieldSelect>
          {!levels.length && (
            <p className="text-sm text-muted-foreground">
              <Link href="/levels" className="text-primary underline">Түвшин</Link> нэмнэ үү.
            </p>
          )}
        </div>
        <div className="space-y-1"><Label>Эхлэх огноо</Label><DatePicker value={form.eventDate} onChange={(eventDate) => setForm({ ...form, eventDate })} /></div>
        <div className="space-y-1"><Label>Байршил</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1"><Label>Хүчин чадал</Label><Input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} /></div>
          <div className="space-y-1"><Label>Хураамж</Label><Input type="number" value={form.fee} onChange={(e) => setForm({ ...form, fee: Number(e.target.value) })} /></div>
        </div>
      </FormDrawer>
    </Shell>
  );
}
