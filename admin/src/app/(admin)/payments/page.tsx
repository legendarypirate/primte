"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api, tugrik } from "@/lib/api";
import { ActionCell, IconActionButton } from "@/components/icon-action-button";
import { DataTable, FilterField, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { FieldSelect } from "@/components/field-select";
import { cn } from "@/lib/utils";

type PaymentRow = {
  id: string;
  method: string;
  methodLabel: string;
  status: string;
  amount: number;
  referenceId: string;
  description?: string;
  dateLabel: string;
  timeLabel: string;
  memberName: string;
  memberCode: string;
  orderStatus: string | null;
  items: string;
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Хүлээгдэж байна",
  paid: "Төлсөн",
  failed: "Цуцлагдсан",
};

function statusClass(status: string) {
  if (status === "paid") return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  if (status === "pending") return "bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return "bg-muted text-muted-foreground";
}

export default function PaymentsPage() {
  const [items, setItems] = useState<PaymentRow[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [checking, setChecking] = useState<string | null>(null);

  async function load() {
    setItems((await api<{ payments: PaymentRow[] }>("/api/admin/payments")).payments);
  }

  useEffect(() => {
    load().catch((e) => toast.error(e.message));
  }, []);

  const filtered = useMemo(
    () =>
      items.filter(
        (p) =>
          (!status || p.status === status) &&
          matchesQuery(query, [p.memberName, p.memberCode, p.methodLabel, p.referenceId, p.items, p.description])
      ),
    [items, query, status]
  );
  const table = useClientTable(filtered, { resetKey: `${query}|${status}` });

  return (
    <Shell>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Төлбөр</h1>
      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Гишүүн, нэхэмжлэх, бараа..."
        unit="төлбөр"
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
          <FilterField label="Төлөв" className="w-40">
            <FieldSelect value={status} onChange={setStatus}>
              <option value="">Бүх төлөв</option>
              <option value="pending">Хүлээгдэж байна</option>
              <option value="paid">Төлсөн</option>
              <option value="failed">Цуцлагдсан</option>
            </FieldSelect>
          </FilterField>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Гишүүн</TableHead>
              <TableHead>Бараа</TableHead>
              <TableHead>Дүн</TableHead>
              <TableHead>Сувгаар</TableHead>
              <TableHead>Төлөв</TableHead>
              <TableHead>Огноо</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  {p.memberName}
                  <div className="text-xs text-muted-foreground">{p.memberCode}</div>
                </TableCell>
                <TableCell className="max-w-xs truncate">{p.items || p.description || "—"}</TableCell>
                <TableCell>{tugrik(p.amount)}</TableCell>
                <TableCell>{p.methodLabel}</TableCell>
                <TableCell>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", statusClass(p.status))}>
                    {STATUS_LABEL[p.status] || p.status}
                  </span>
                </TableCell>
                <TableCell>
                  {p.dateLabel}
                  <div className="text-xs text-muted-foreground">{p.timeLabel}</div>
                </TableCell>
                <TableCell>
                  {p.status === "pending" && p.method === "most" ? (
                    <ActionCell>
                      <IconActionButton
                        action="approve"
                        disabled={checking === p.id}
                        onClick={async () => {
                          setChecking(p.id);
                          try {
                            await api(`/api/admin/payments/${p.id}/check`, { method: "POST" });
                            await load();
                            toast.success("Төлбөрийн төлөв шинэчлэгдлээ.");
                          } catch (e) {
                            toast.error(e instanceof Error ? e.message : "Шалгаж чадсангүй.");
                          } finally {
                            setChecking(null);
                          }
                        }}
                      />
                    </ActionCell>
                  ) : null}
                </TableCell>
              </TableRow>
            ))}
            {table.visible.length === 0 && <TableEmpty colSpan={7}>Төлбөр алга.</TableEmpty>}
          </TableBody>
        </Table>
      </DataTable>
    </Shell>
  );
}
