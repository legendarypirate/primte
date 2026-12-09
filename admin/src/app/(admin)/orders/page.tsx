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

type Order = {
  id: string;
  total: number;
  status: string;
  paymentMethod?: string;
  paymentMethodLabel?: string;
  dateLabel?: string;
  timeLabel?: string;
  createdAt: string;
  Member?: { name: string; memberCode: string };
  items?: { name: string; quantity: number; price: number }[];
  payment?: { id: string; method: string; status: string } | null;
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Хүлээгдэж байна",
  paid: "Төлсөн",
  fulfilled: "Хүргэсэн",
  cancelled: "Цуцлагдсан",
};

function statusClass(status: string) {
  if (status === "paid" || status === "fulfilled") return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  if (status === "pending") return "bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return "bg-muted text-muted-foreground";
}

export default function OrdersPage() {
  const [items, setItems] = useState<Order[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");

  async function load() {
    setItems((await api<{ orders: Order[] }>("/api/admin/orders")).orders);
  }
  useEffect(() => {
    load().catch((e) => toast.error(e.message));
  }, []);

  const filtered = useMemo(
    () =>
      items.filter(
        (o) =>
          (!status || o.status === status) &&
          matchesQuery(query, [
            o.Member?.name,
            o.Member?.memberCode,
            o.status,
            o.paymentMethodLabel,
            ...(o.items || []).map((i) => i.name),
          ])
      ),
    [items, query, status]
  );
  const table = useClientTable(filtered, { resetKey: `${query}|${status}` });

  return (
    <Shell>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Захиалга</h1>
      <DataTable
        search={query}
        onSearchChange={setQuery}
        searchPlaceholder="Гишүүн, бараа..."
        unit="захиалга"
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
              <option value="fulfilled">Хүргэсэн</option>
              <option value="cancelled">Цуцлагдсан</option>
            </FieldSelect>
          </FilterField>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Гишүүн</TableHead>
              <TableHead>Бараа</TableHead>
              <TableHead>Нийт</TableHead>
              <TableHead>Төлбөр</TableHead>
              <TableHead>Төлөв</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.visible.map((o) => (
              <TableRow key={o.id}>
                <TableCell>
                  {o.Member?.name}
                  <div className="text-xs text-muted-foreground">{o.Member?.memberCode}</div>
                </TableCell>
                <TableCell>{(o.items || []).map((i) => `${i.name} ×${i.quantity}`).join(", ")}</TableCell>
                <TableCell>{tugrik(o.total)}</TableCell>
                <TableCell>{o.paymentMethodLabel || (o.paymentMethod === "most" ? "MOST QR" : "Wallet")}</TableCell>
                <TableCell>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", statusClass(o.status))}>
                    {STATUS_LABEL[o.status] || o.status}
                  </span>
                </TableCell>
                <TableCell>
                  <ActionCell>
                    {o.status === "pending" && o.payment?.id ? (
                      <IconActionButton
                        action="approve"
                        onClick={async () => {
                          try {
                            await api(`/api/admin/payments/${o.payment!.id}/check`, { method: "POST" });
                            await load();
                          } catch (e) {
                            toast.error(e instanceof Error ? e.message : "Шалгаж чадсангүй.");
                          }
                        }}
                      />
                    ) : null}
                    {o.status === "paid" ? (
                      <IconActionButton
                        action="deliver"
                        onClick={async () => {
                          await api(`/api/admin/orders/${o.id}`, { method: "PUT", body: JSON.stringify({ status: "fulfilled" }) });
                          load();
                        }}
                      />
                    ) : null}
                  </ActionCell>
                </TableCell>
              </TableRow>
            ))}
            {table.visible.length === 0 && <TableEmpty colSpan={6}>Захиалга алга.</TableEmpty>}
          </TableBody>
        </Table>
      </DataTable>
    </Shell>
  );
}
