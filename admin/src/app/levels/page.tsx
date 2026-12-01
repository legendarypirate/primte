"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { ActionCell, IconActionButton } from "@/components/icon-action-button";
import { DataTable, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { FormDrawer } from "@/components/form-drawer";

type Level = { id: string; name: string; rank: number; sortOrder: number };

const empty = { name: "", rank: "1", sortOrder: "1" };

export default function CompetitionLevelsPage() {
  const [items, setItems] = useState<Level[]>([]);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await api<{ levels: Level[] }>("/api/admin/competition-levels");
    setItems(data.levels);
  }

  useEffect(() => {
    load().catch((e) => toast.error(e.message));
  }, []);

  const filtered = useMemo(
    () => items.filter((item) => matchesQuery(query, [item.name, item.rank])),
    [items, query]
  );
  const table = useClientTable(filtered, { resetKey: query });

  function close() {
    setOpen(false);
    setEditing(null);
    setForm(empty);
  }

  function openCreate() {
    const next = items.length ? Math.max(...items.map((item) => item.sortOrder || 0)) + 1 : 1;
    setEditing(null);
    setForm({ name: "", rank: "1", sortOrder: String(next) });
    setOpen(true);
  }

  function openEdit(item: Level) {
    setEditing(item.id);
    setForm({
      name: item.name,
      rank: String(item.rank ?? 1),
      sortOrder: String(item.sortOrder ?? 0),
    });
    setOpen(true);
  }

  function payload() {
    return {
      name: form.name.trim(),
      rank: Number(form.rank) || 1,
      sortOrder: Number(form.sortOrder) || 0,
    };
  }

  async function save() {
    if (!form.name.trim()) return toast.error("Нэр оруулна уу.");
    setSaving(true);
    try {
      if (editing) {
        await api(`/api/admin/competition-levels/${editing}`, { method: "PUT", body: JSON.stringify(payload()) });
      } else {
        await api("/api/admin/competition-levels", { method: "POST", body: JSON.stringify(payload()) });
      }
      toast.success("Хадгаллаа");
      close();
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Түвшин</h1>
          <p className="text-sm text-muted-foreground">
            Тэмцээний түвшинг эндээс нэмнэ. Үүсгэх, засах үед эдгээрээс сонгоно.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" /> Шинэ түвшин
        </Button>
      </div>
      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Түвшин хайх..."
        unit="түвшин"
        total={table.total}
        page={table.page}
        pageCount={table.pageCount}
        onPageChange={table.setPage}
        pageSize={table.pageSize}
        onPageSizeChange={table.setPageSize}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Нэр</TableHead>
              <TableHead>Дугаар</TableHead>
              <TableHead>Дараалал</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.rank}</TableCell>
                <TableCell>{item.sortOrder}</TableCell>
                <TableCell>
                  <ActionCell>
                    <IconActionButton action="edit" onClick={() => openEdit(item)} />
                    <IconActionButton
                      action="delete"
                      onClick={async () => {
                        if (!confirm("Устгах уу?")) return;
                        await api(`/api/admin/competition-levels/${item.id}`, { method: "DELETE" });
                        load();
                      }}
                    />
                  </ActionCell>
                </TableCell>
              </TableRow>
            ))}
            {table.visible.length === 0 && <TableEmpty colSpan={4}>Түвшин алга.</TableEmpty>}
          </TableBody>
        </Table>
      </DataTable>

      <FormDrawer
        open={open}
        onOpenChange={(next) => { if (!next) close(); else setOpen(true); }}
        title={editing ? "Түвшин засах" : "Шинэ түвшин"}
        footer={
          <>
            <Button variant="outline" onClick={close}>Болих</Button>
            <Button onClick={save} disabled={saving}>
              {saving ? "Хадгалж байна..." : editing ? "Шинэчлэх" : "Үүсгэх"}
            </Button>
          </>
        }
      >
        <div className="space-y-1">
          <Label>Нэр</Label>
          <Input autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Level II" />
        </div>
        <div className="space-y-1">
          <Label>Дугаар (1–5)</Label>
          <Input type="number" min={1} max={5} value={form.rank} onChange={(e) => setForm({ ...form, rank: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label>Дараалал</Label>
          <Input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
        </div>
      </FormDrawer>
    </Shell>
  );
}
