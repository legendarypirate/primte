"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Printer, QrCode } from "lucide-react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

function qrSrc(payload: string, size = 280) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=10&data=${encodeURIComponent(payload)}`;
}

function when(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("mn-MN", { hour12: false });
}

export default function AttendancePage() {
  const [items, setItems] = useState<Row[]>([]);
  const [payload, setPayload] = useState("");
  const [query, setQuery] = useState("");
  const [scanValue, setScanValue] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadRows = useCallback(async () => {
    setItems((await api<{ attendance: Row[] }>("/api/admin/attendance")).attendance);
  }, []);

  const loadQr = useCallback(async () => {
    const data = await api<{ payload: string }>("/api/admin/attendance/qr");
    setPayload(data.payload);
  }, []);

  useEffect(() => {
    loadRows().catch((e) => toast.error(e.message));
    loadQr().catch((e) => toast.error(e.message));
  }, [loadRows, loadQr]);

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

  function printQr() {
    if (!payload) return;
    const src = qrSrc(payload, 480);
    const win = window.open("", "_blank", "width=640,height=720");
    if (!win) return;
    win.document.write(`<!doctype html><html><head><title>PRIME ирц QR</title>
      <style>
        body { font-family: sans-serif; text-align: center; padding: 32px; color: #111; }
        img { width: 420px; height: 420px; }
        h1 { font-size: 22px; margin: 16px 0 8px; }
        p { color: #555; font-size: 14px; }
      </style></head><body>
      <h1>PRIME Club</h1>
      <p>Ирц бүртгэх QR · Аппаараа уншуулна</p>
      <img src="${src}" alt="PRIME ирц QR" />
      </body></html>`);
    win.document.close();
    win.focus();
    win.onload = () => win.print();
  }

  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Ирц / QR</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Нэг QR-ийг хэвлэж клубт тавина. Гишүүн аппаараа уншуулж ирнэ, явахдаа явсан товч дарна.
            Байршлыг <Link href="/settings" className="text-primary underline">Тохиргоо</Link> дээр OpenStreetMap-аар оруулна.
          </p>
        </div>
        <Button onClick={() => setOpen(true)} variant="outline">
          <QrCode className="size-4" /> Гишүүний QR
        </Button>
      </div>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>Клубын QR</CardTitle>
            <CardDescription>Хэвлээд клубт байрлуулна. Шинэчлэгдэхгүй.</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={printQr} disabled={!payload}>
            <Printer className="size-4" /> Хэвлэх
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3 pb-6">
          <div className="rounded-xl bg-white p-3">
            {payload ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrSrc(payload)} alt="Клубын ирц QR" width={240} height={240} className="size-60" />
            ) : (
              <div className="flex size-60 items-center justify-center text-muted-foreground">QR ачаалж байна...</div>
            )}
          </div>
          <p className="text-center text-xs text-muted-foreground">Апп дээрээс уншуулна. Байршлыг шалгана.</p>
        </CardContent>
      </Card>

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
