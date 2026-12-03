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
import { api, tugrik } from "@/lib/api";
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

function competitionTypeLabel(c: Competition) {
  const names = (c.matchTypes || []).map((type) => type.name).filter(Boolean);
  if (names.length) return names.join(" · ");
  return c.subtitle || "";
}

function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
}

const ROMANS = ["", "I", "II", "III", "IV", "V"];

function shortLevelName(name: string, rank?: number) {
  const roman = name.match(/\b(I{1,3}|IV|V|VI{0,3}|IX|X)\b/i)?.[1];
  if (roman) return roman.toUpperCase();
  if (rank && ROMANS[rank]) return ROMANS[rank];
  return name.replace(/^level\s+/i, "").trim() || name;
}

function CheckFilters({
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
        const checked = value.includes(option.id);
        return (
          <label
            key={option.id}
            className={cn(
              "flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-2 text-xs",
              checked ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
            )}
          >
            <input
              type="checkbox"
              checked={checked}
              onChange={() => onChange(toggleId(value, option.id))}
              className="size-3.5 accent-primary"
            />
            {option.name}
          </label>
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
  const [status, setStatus] = useState("");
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

  const filtered = useMemo(
    () =>
      items.filter(
        (c) => {
          const visibility =
            status === "draft" ? c.published === false
            : status === "published" ? c.published !== false
            : !status || c.status === status;
          return (
            visibility
            && competitionHasAnyMatchType(c, matchTypeIds)
            && competitionHasAnyLevel(c, levelIds)
            && matchesQuery(query, [c.title, c.subtitle, competitionTypeLabel(c), c.level, c.location, c.status, c.eventDate])
          );
        }
      ),
    [items, query, status, matchTypeIds, levelIds]
  );
  const table = useClientTable(filtered, { resetKey: `${query}|${status}|${matchTypeIds.join(",")}|${levelIds.join(",")}` });
  const hasFilters = Boolean(status || matchTypeIds.length || levelIds.length || query.trim());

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
          setStatus("");
          setMatchTypeIds([]);
          setLevelIds([]);
          setQuery("");
        }}
        filters={
          <>
            <FilterField label="Төлөв" className="w-36">
              <FieldSelect value={status} onChange={setStatus}>
                <option value="">Бүх төлөв</option>
                <option value="draft">Ноорог</option>
                <option value="published">Нийтэлсэн</option>
                <option value="upcoming">upcoming</option>
                <option value="open">open</option>
                <option value="past">past</option>
              </FieldSelect>
            </FilterField>
            {matchTypes.length > 0 && (
              <FilterField label="Төрөл" className="min-w-0 flex-row items-center gap-2">
                <CheckFilters options={matchTypes} value={matchTypeIds} onChange={setMatchTypeIds} />
              </FilterField>
            )}
            {usedLevels.length > 0 && (
              <FilterField label="Түвшин" className="min-w-0 flex-row items-center gap-2">
                <CheckFilters
                  options={usedLevels.map((level) => ({ id: level.id, name: shortLevelName(level.name, level.rank) }))}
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
              <TableHead>Нэр</TableHead>
              <TableHead>Төрөл</TableHead>
              <TableHead>Түвшин</TableHead>
              <TableHead>Огноо</TableHead>
              <TableHead>Хураамж</TableHead>
              <TableHead>Оролцогч</TableHead>
              <TableHead>Төлөв</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((c) => (
              <TableRow key={c.id}>
                <TableCell>
                  <div className="font-medium">{c.title}</div>
                </TableCell>
                <TableCell>{competitionTypeLabel(c) || "—"}</TableCell>
                <TableCell>{c.level || "—"}</TableCell>
                <TableCell>{String(c.eventDate || "").slice(0, 10)}</TableCell>
                <TableCell>{tugrik(c.fee)}</TableCell>
                <TableCell>{c.joined || 0}/{c.capacity}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <StatusBadge active={c.published !== false} activeLabel="Нийтэлсэн" inactiveLabel="Ноорог" />
                    <span className="text-xs text-muted-foreground">{c.status}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <ActionCell>
                    {c.published === false && (
                      <Button
                        size="sm"
                        onClick={async () => {
                          try {
                            await api(`/api/admin/competitions/${c.id}/publish`, { method: "POST" });
                            toast.success("Нийтэллээ");
                            await load();
                          } catch (e) {
                            toast.error(e instanceof Error ? e.message : "Алдаа");
                          }
                        }}
                      >
                        Нийтлэх
                      </Button>
                    )}
                    <Link
                      href={`/competitions/${c.id}/scoring`}
                      title="Оноо & үр дүн"
                      className={buttonVariants({ variant: "ghost", size: "icon" })}
                    >
                      <Trophy className="size-4 text-amber-500" />
                    </Link>
                    <IconActionButton action="edit" onClick={() => router.push(`/competitions/${c.id}`)} />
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
            ))}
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
