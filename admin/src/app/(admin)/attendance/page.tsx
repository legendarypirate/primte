"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { QrCode } from "lucide-react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { DataTable, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { FormDrawer } from "@/components/form-drawer";

type Row = {
  id: string;
  createdAt: string;
  checkOutAt?: string | null;
  hours?: number;
  present?: boolean;
  note?: string;
  title?: string;
  Member?: { name: string; memberCode: string };
};

function when(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("mn-MN", { hour12: false });
}

export default function AttendancePage() {
  const [items, setItems] = useState<Row[]>([]);
  const [query, setQuery] = useState("");
  const [scanValue, setScanValue] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadRows = useCallback(async () => {
    setItems((await api<{ attendance: Row[] }>("/api/admin/attendance")).attendance);
  }, []);

  useEffect(() => {
    loadRows().catch((e) => toast.error(e.message));
  }, [loadRows]);

  const filtered = useMemo(
    () => items.filter((r) => matchesQuery(query, [r.Member?.name, r.Member?.memberCode, r.note, r.title])),
    [items, query]
  );
  const table = useClientTable(filtered, { resetKey: query });

  function close() {
    setOpen(false);
    setScanValue("");
  }

  async function scan() {
    if (!scanValue.trim()) return toast.error("QR код оруулна уу.");
    setSaving(true);
    try {
      const data = await api<{ member: { name: string }; message: string }>("/api/admin/attendance/scan", {
        method: "POST",
        body: JSON.stringify({ payload: scanValue }),
      });
      toast.success(data.message || `${data.member.name} ирц бүртгэгдлээ`);
      close();
      await loadRows();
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
          <h1 className="text-2xl font-semibold tracking-tight">Ирц</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Гишүүн аппаараа уншуулж ирнэ, явахдаа явсан товч дарна.
            Байршлыг <Link href="/settings" className="text-primary underline">Тохиргоо</Link> дээр оруулна.
          </p>
        </div>
        <Button onClick={() => setOpen(true)} variant="outline">
          <QrCode className="size-4" /> Гишүүний QR
        </Button>
      </div>

      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Гишүүн, ID..."
        unit="ирц"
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
              <TableHead>Гишүүн</TableHead>
              <TableHead>Гишүүний ID</TableHead>
              <TableHead>Ирсэн</TableHead>
              <TableHead>Явсан</TableHead>
              <TableHead>Цаг</TableHead>
              <TableHead>XP</TableHead>
              <TableHead>Төлөв</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.Member?.name}</TableCell>
                <TableCell>{r.Member?.memberCode}</TableCell>
                <TableCell>{when(r.createdAt)}</TableCell>
                <TableCell>{when(r.checkOutAt)}</TableCell>
                <TableCell>{r.checkOutAt ? `${r.hours ?? 0} ц` : "—"}</TableCell>
                <TableCell>{r.checkOutAt && (r.hours ?? 0) >= 1 ? `+${r.hours}` : "—"}</TableCell>
                <TableCell>{r.present ? "Клубт байгаа" : "Гарсан"}</TableCell>
              </TableRow>
            ))}
            {table.visible.length === 0 && <TableEmpty colSpan={7}>Ирц алга.</TableEmpty>}
          </TableBody>
        </Table>
      </DataTable>

      <FormDrawer
        open={open}
        onOpenChange={(next) => { if (!next) close(); else setOpen(true); }}
        title="Гишүүний QR уншуулах"
        description="Аппгүй үед гишүүний QR-ийг энд уншуулж ирсэн/явсныг ээлжлэн бүртгэнэ."
        footer={
          <>
            <Button variant="outline" onClick={close}>Болих</Button>
            <Button onClick={scan} disabled={saving}>{saving ? "Бүртгэж байна..." : "Бүртгэх"}</Button>
          </>
        }
      >
        <div className="space-y-1">
          <Label>QR код</Label>
          <Input
            autoFocus
            placeholder="PRIME|PRIME-000125|timestamp"
            value={scanValue}
            onChange={(e) => setScanValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && scan()}
          />
        </div>
      </FormDrawer>
    </Shell>
  );
}
