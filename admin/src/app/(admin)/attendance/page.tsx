"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Bell, LogOut, QrCode } from "lucide-react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { can } from "@/lib/auth";
import { DataTable, FilterField, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { DatePicker } from "@/components/date-picker";
import { FieldSelect } from "@/components/field-select";
import { FormDrawer } from "@/components/form-drawer";

type Row = {
  id: string;
  createdAt: string;
  checkOutAt?: string | null;
  hours?: number;
  present?: boolean;
  note?: string;
  title?: string;
  memberId?: string;
  Member?: { id?: string; name: string; firstName?: string; lastName?: string; memberCode: string };
};

function when(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("mn-MN", { hour12: false });
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimer(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${hours}:${pad2(minutes)}:${pad2(seconds)}`;
}

function sessionMs(row: Row, now: number) {
  const start = new Date(row.createdAt).getTime();
  const end = row.checkOutAt ? new Date(row.checkOutAt).getTime() : now;
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 0;
  return end - start;
}

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

function SelectCheckbox({
  checked,
  indeterminate = false,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={onChange}
      onClick={(e) => e.stopPropagation()}
      aria-label={label}
      className="size-4 accent-primary disabled:opacity-40"
    />
  );
}

export default function AttendancePage() {
  const [items, setItems] = useState<Row[]>([]);
  const [query, setQuery] = useState("");
  const [scanValue, setScanValue] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [checkingOutId, setCheckingOutId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [presentOnly, setPresentOnly] = useState(false);
  const [date, setDate] = useState("");
  const canMarkLeft = can("attendance.scan");

  const loadRows = useCallback(async () => {
    const params = new URLSearchParams();
    if (presentOnly) params.set("present", "1");
    if (date) params.set("date", date);
    const qs = params.toString();
    const rows = (await api<{ attendance: Row[] }>(`/api/admin/attendance${qs ? `?${qs}` : ""}`)).attendance;
    setItems(rows);
    const present = new Set(rows.filter((r) => r.present).map((r) => r.id));
    setSelectedIds((current) => current.filter((id) => present.has(id)));
  }, [presentOnly, date]);

  useEffect(() => {
    loadRows().catch((e) => toast.error(e.message));
  }, [loadRows]);

  const filtered = useMemo(
    () =>
      items.filter((r) =>
        matchesQuery(query, [r.Member?.name, r.Member?.firstName, r.Member?.lastName, r.Member?.memberCode])
      ),
    [items, query]
  );
  const table = useClientTable(filtered, { resetKey: `${query}|${presentOnly}|${date}` });
  const hasFilters = presentOnly || Boolean(date) || Boolean(query.trim());
  const hasLiveTimer = useMemo(() => items.some((r) => r.present), [items]);
  const now = useNow(hasLiveTimer);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectableVisible = useMemo(
    () => table.visible.filter((r) => r.present),
    [table.visible]
  );
  const allVisibleSelected =
    selectableVisible.length > 0 && selectableVisible.every((r) => selectedSet.has(r.id));
  const someVisibleSelected = selectableVisible.some((r) => selectedSet.has(r.id));

  function toggleOne(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  }

  function toggleVisible() {
    const visibleIds = selectableVisible.map((r) => r.id);
    if (allVisibleSelected) {
      const drop = new Set(visibleIds);
      setSelectedIds((current) => current.filter((id) => !drop.has(id)));
      return;
    }
    setSelectedIds((current) => [...new Set([...current, ...visibleIds])]);
  }

  async function sendLeaveReminder() {
    if (!selectedIds.length) return toast.error("Гишүүн сонгоно уу.");
    setSending(true);
    try {
      const data = await api<{ sent: number; tokenCount: number; skipped?: boolean }>(
        "/api/admin/attendance/remind-leave",
        {
          method: "POST",
          body: JSON.stringify({ attendanceIds: selectedIds }),
        }
      );
      if (data.skipped) {
        toast.error("Firebase тохируулаагүй тул мэдэгдэл илгээгдсэнгүй.");
      } else if (!data.tokenCount) {
        toast.error("Сонгосон гишүүдэд төхөөрөмжийн мэдэгдэл тохируулаагүй байна.");
      } else {
        toast.success(`${data.sent} гишүүнд «Та явсан товчоо дарна уу» илгээлээ`);
      }
      setSelectedIds([]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setSending(false);
    }
  }

  function close() {
    setOpen(false);
    setScanValue("");
  }

  async function markLeft(row: Row) {
    if (checkingOutId) return;
    setCheckingOutId(row.id);
    try {
      const data = await api<{ message: string }>(`/api/admin/attendance/${row.id}/check-out`, {
        method: "POST",
      });
      toast.success(data.message || "Явсан бүртгэгдлээ");
      await loadRows();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setCheckingOutId(null);
    }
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
        <div className="flex flex-wrap items-center gap-2">
          {canMarkLeft ? (
            <Button onClick={sendLeaveReminder} disabled={sending || selectedIds.length === 0}>
              <Bell className="size-4" />
              {sending ? "Илгээж байна..." : `Мэдэгдэл илгээх${selectedIds.length ? ` (${selectedIds.length})` : ""}`}
            </Button>
          ) : null}
          <Button onClick={() => setOpen(true)} variant="outline">
            <QrCode className="size-4" /> Гишүүний QR
          </Button>
        </div>
      </div>

      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Гишүүний нэрээр хайх..."
        unit="ирц"
        total={table.total}
        page={table.page}
        pageCount={table.pageCount}
        onPageChange={table.setPage}
        pageSize={table.pageSize}
        onPageSizeChange={table.setPageSize}
        hasActiveFilters={hasFilters}
        onClear={() => {
          setQuery("");
          setPresentOnly(false);
          setDate("");
        }}
        filters={
          <>
            <FilterField label="Төлөв" className="w-56">
              <FieldSelect value={presentOnly ? "present" : ""} onChange={(value) => setPresentOnly(value === "present")}>
                <option value="">Бүгд</option>
                <option value="present">Яг одоо клубт байгаа</option>
              </FieldSelect>
            </FilterField>
            <FilterField label="Огноо" className="w-44">
              <DatePicker value={date} onChange={setDate} placeholder="Бүх өдөр" />
            </FilterField>
          </>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <SelectCheckbox
                  checked={allVisibleSelected}
                  indeterminate={someVisibleSelected && !allVisibleSelected}
                  onChange={toggleVisible}
                  label="Хуудасны ирсэн гишүүдийг сонгох"
                  disabled={!selectableVisible.length}
                />
              </TableHead>
              <TableHead>Гишүүний ID</TableHead>
              <TableHead>Гишүүн</TableHead>
              <TableHead>Ирсэн</TableHead>
              <TableHead>Явсан</TableHead>
              <TableHead>Цаг</TableHead>
              <TableHead>XP</TableHead>
              <TableHead>Төлөв</TableHead>
              {canMarkLeft ? <TableHead></TableHead> : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((r) => (
              <TableRow key={r.id} data-state={selectedSet.has(r.id) ? "selected" : undefined}>
                <TableCell>
                  <SelectCheckbox
                    checked={selectedSet.has(r.id)}
                    disabled={!r.present}
                    onChange={() => toggleOne(r.id)}
                    label={`${r.Member?.name || "Гишүүн"} сонгох`}
                  />
                </TableCell>
                <TableCell>{r.Member?.memberCode}</TableCell>
                <TableCell>{r.Member?.name}</TableCell>
                <TableCell>{when(r.createdAt)}</TableCell>
                <TableCell>{when(r.checkOutAt)}</TableCell>
                <TableCell className={r.present ? "font-mono tabular-nums text-emerald-600" : "font-mono tabular-nums"}>
                  {formatTimer(sessionMs(r, now))}
                </TableCell>
                <TableCell>{r.checkOutAt && (r.hours ?? 0) >= 1 ? `+${r.hours}` : "—"}</TableCell>
                <TableCell>{r.present ? "Клубт байгаа" : "Гарсан"}</TableCell>
                {canMarkLeft ? (
                  <TableCell>
                    {r.present ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={checkingOutId === r.id}
                        onClick={() => markLeft(r)}
                      >
                        <LogOut className="size-4" />
                        {checkingOutId === r.id ? "Бүртгэж байна..." : "Явсан"}
                      </Button>
                    ) : null}
                  </TableCell>
                ) : null}
              </TableRow>
            ))}
            {table.visible.length === 0 && <TableEmpty colSpan={canMarkLeft ? 9 : 8}>Ирц алга.</TableEmpty>}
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
