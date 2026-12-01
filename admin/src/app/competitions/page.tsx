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
  stageCount?: number;
};

type CompetitionLevel = { id: string; name: string };

const empty = { title: "", eventDate: "", location: "", capacity: 50, fee: 250000, competitionLevelId: "" };

export default function CompetitionsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Competition[]>([]);
  const [levels, setLevels] = useState<CompetitionLevel[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await api<{ competitions: Competition[] }>("/api/admin/competitions");
    setItems(data.competitions);
  }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);
  useEffect(() => {
    api<{ competitionLevels?: CompetitionLevel[] }>("/api/admin/lookups")
      .then((data) => setLevels(data.competitionLevels || []))
      .catch(() => {});
  }, []);

  const filtered = useMemo(
    () =>
      items.filter(
        (c) => {
          const visibility =
            status === "draft" ? c.published === false
            : status === "published" ? c.published !== false
            : !status || c.status === status;
          return visibility && matchesQuery(query, [c.title, c.subtitle, c.location, c.status, c.eventDate]);
        }
      ),
    [items, query, status]
  );
  const table = useClientTable(filtered, { resetKey: `${query}|${status}` });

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
        hasActiveFilters={Boolean(status || query.trim())}
        onClear={() => {
          setStatus("");
          setQuery("");
        }}
        filters={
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
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Нэр</TableHead>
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
                  {c.subtitle && <div className="text-xs text-muted-foreground">{c.subtitle}</div>}
                </TableCell>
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
            {table.visible.length === 0 && <TableEmpty colSpan={6}>Тэмцээн алга.</TableEmpty>}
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
