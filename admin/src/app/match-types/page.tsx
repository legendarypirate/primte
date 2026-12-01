"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";
import { can } from "@/lib/auth";
import { ActionCell, IconActionButton } from "@/components/icon-action-button";
import { DataTable, TableEmpty, matchesQuery, useClientTable } from "@/components/data-table";
import { FormDrawer } from "@/components/form-drawer";

type MatchType = { id: string; name: string; comment?: string; divisionIds?: string[] };
type Division = { id: string; abbreviation: string; name: string; description?: string };
type PersonCategory = {
  id: string;
  name: string;
  code?: string;
  comment?: string;
  ruleLabel?: string;
  electName?: string;
  fallbackName?: string;
  isSystem?: boolean;
  sortOrder?: number;
};

const emptyType = { name: "", comment: "", divisionIds: [] as string[] };
const emptyDivision = { abbreviation: "", name: "", description: "", matchTypeIds: [] as string[] };
const emptyCategory = { name: "", comment: "" };

function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export default function MatchSetupPage() {
  const canTypes = can("match_types.manage");
  const canDivs = can("divisions.manage");
  const [tab, setTab] = useState("types");

  const [types, setTypes] = useState<MatchType[]>([]);
  const [typeQuery, setTypeQuery] = useState("");
  const [typeForm, setTypeForm] = useState(emptyType);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [typeOpen, setTypeOpen] = useState(false);
  const [typeSaving, setTypeSaving] = useState(false);

  const [divisions, setDivisions] = useState<Division[]>([]);
  const [divQuery, setDivQuery] = useState("");
  const [divForm, setDivForm] = useState(emptyDivision);
  const [editingDiv, setEditingDiv] = useState<string | null>(null);
  const [divOpen, setDivOpen] = useState(false);
  const [divSaving, setDivSaving] = useState(false);

  const [categories, setCategories] = useState<PersonCategory[]>([]);
  const [catQuery, setCatQuery] = useState("");
  const [catForm, setCatForm] = useState(emptyCategory);
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [catOpen, setCatOpen] = useState(false);
  const [catSaving, setCatSaving] = useState(false);

  async function loadTypes() {
    const data = await api<{ matchTypes: MatchType[] }>("/api/admin/match-types");
    setTypes(data.matchTypes);
  }

  async function loadDivisions() {
    const data = await api<{ divisions: Division[] }>("/api/admin/divisions");
    setDivisions(data.divisions);
  }

  async function loadCategories() {
    const data = await api<{ categories: PersonCategory[] }>("/api/admin/person-categories");
    setCategories(data.categories);
  }

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    if (requested === "divisions" && can("divisions.manage")) setTab("divisions");
    else if (requested === "categories") setTab("categories");
    else if (!can("match_types.manage") && can("divisions.manage")) setTab("divisions");
    api<{ matchTypes?: MatchType[]; divisions?: Division[]; personCategories?: PersonCategory[] }>("/api/admin/lookups")
      .then((data) => {
        if (data.matchTypes) setTypes(data.matchTypes);
        if (data.divisions) setDivisions(data.divisions);
        if (data.personCategories) setCategories(data.personCategories);
      })
      .catch((e) => toast.error(e.message));
    if (can("match_types.manage")) loadTypes().catch((e) => toast.error(e.message));
    if (can("divisions.manage")) loadDivisions().catch((e) => toast.error(e.message));
    loadCategories().catch((e) => toast.error(e.message));
  }, []);

  const typeTable = useClientTable(
    useMemo(() => types.filter((item) => matchesQuery(typeQuery, [item.name, item.comment])), [types, typeQuery]),
    { resetKey: typeQuery }
  );
  const divTable = useClientTable(
    useMemo(
      () => divisions.filter((item) => matchesQuery(divQuery, [item.abbreviation, item.name, item.description])),
      [divisions, divQuery]
    ),
    { resetKey: divQuery }
  );
  const catTable = useClientTable(
    useMemo(
      () => categories.filter((item) => matchesQuery(catQuery, [item.name, item.comment])),
      [categories, catQuery]
    ),
    { resetKey: catQuery }
  );

  function setActiveTab(next: string) {
    setTab(next);
    const query = next === "types" ? "/match-types" : `/match-types?tab=${next}`;
    window.history.replaceState(null, "", query);
  }

  function closeType() {
    setTypeOpen(false);
    setEditingType(null);
    setTypeForm(emptyType);
  }

  function closeDiv() {
    setDivOpen(false);
    setEditingDiv(null);
    setDivForm(emptyDivision);
  }

  function closeCat() {
    setCatOpen(false);
    setEditingCat(null);
    setCatForm(emptyCategory);
  }

  async function saveType() {
    if (!typeForm.name.trim()) return toast.error("Нэр оруулна уу.");
    setTypeSaving(true);
    try {
      if (editingType) {
        await api(`/api/admin/match-types/${editingType}`, { method: "PUT", body: JSON.stringify(typeForm) });
      } else {
        await api("/api/admin/match-types", { method: "POST", body: JSON.stringify(typeForm) });
      }
      toast.success("Хадгаллаа");
      closeType();
      await Promise.all([loadTypes(), canDivs ? loadDivisions() : Promise.resolve()]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setTypeSaving(false);
    }
  }

  async function saveDivision() {
    if (!divForm.abbreviation.trim() || !divForm.name.trim()) return toast.error("Товчлол, нэр оруулна уу.");
    setDivSaving(true);
    try {
      if (editingDiv) {
        await api(`/api/admin/divisions/${editingDiv}`, { method: "PUT", body: JSON.stringify(divForm) });
      } else {
        await api("/api/admin/divisions", { method: "POST", body: JSON.stringify(divForm) });
      }
      toast.success("Хадгаллаа");
      closeDiv();
      await Promise.all([loadDivisions(), canTypes ? loadTypes() : Promise.resolve()]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setDivSaving(false);
    }
  }

  async function saveCategory() {
    if (!catForm.name.trim()) return toast.error("Нэр оруулна уу.");
    setCatSaving(true);
    try {
      if (editingCat) {
        await api(`/api/admin/person-categories/${editingCat}`, { method: "PUT", body: JSON.stringify(catForm) });
      } else {
        await api("/api/admin/person-categories", { method: "POST", body: JSON.stringify(catForm) });
      }
      toast.success("Хадгаллаа");
      closeCat();
      await loadCategories();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setCatSaving(false);
    }
  }

  const showTabs = canTypes || canDivs;

  function linkedDivisionLabels(type: MatchType) {
    const ids = new Set(type.divisionIds || []);
    return divisions.filter((item) => ids.has(item.id)).map((item) => item.abbreviation);
  }

  function linkedTypeLabels(divisionId: string) {
    return types.filter((type) => (type.divisionIds || []).includes(divisionId)).map((type) => type.name);
  }

  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Төрөл, ангилал</h1>
          <p className="text-sm text-muted-foreground">Төрөлд ангилал холбоно. Хүний категори IPSC Individual Categories дүрмээр (нас, хүйс, шилжилт).</p>
        </div>
        {tab === "divisions" ? (
          canDivs && (
            <Button onClick={() => { closeDiv(); setDivOpen(true); }}>
              <Plus className="size-4" /> Шинэ ангилал
            </Button>
          )
        ) : tab === "categories" ? (
          <Button onClick={() => { closeCat(); setCatOpen(true); }}>
            <Plus className="size-4" /> Шинэ категори
          </Button>
        ) : (
          canTypes && (
            <Button onClick={() => { closeType(); setTypeOpen(true); }}>
              <Plus className="size-4" /> Шинэ төрөл
            </Button>
          )
        )}
      </div>

      <Tabs value={tab} onValueChange={(value) => setActiveTab(String(value))} className="gap-4">
        {showTabs && (
          <TabsList variant="line" className="mb-2">
            {canTypes && <TabsTrigger value="types">Тоглолтын төрөл</TabsTrigger>}
            {canDivs && <TabsTrigger value="divisions">Ангилал</TabsTrigger>}
            <TabsTrigger value="categories">Категори</TabsTrigger>
          </TabsList>
        )}

        {canTypes && (
          <TabsContent value="types">
            <DataTable
              search={typeQuery}
              onSearchChange={setTypeQuery}
              searchPlaceholder="Төрөл хайх..."
              unit="төрөл"
              total={typeTable.total}
              page={typeTable.page}
              pageCount={typeTable.pageCount}
              onPageChange={typeTable.setPage}
              pageSize={typeTable.pageSize}
              onPageSizeChange={typeTable.setPageSize}
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Нэр</TableHead>
                    <TableHead>Ангилал</TableHead>
                    <TableHead>Comment</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {typeTable.visible.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        {linkedDivisionLabels(item).join(", ") || <span className="text-muted-foreground">Холбоогүй</span>}
                      </TableCell>
                      <TableCell>{item.comment || "—"}</TableCell>
                      <TableCell>
                        <ActionCell>
                          <IconActionButton
                            action="edit"
                            onClick={() => {
                              setEditingType(item.id);
                              setTypeForm({
                                name: item.name,
                                comment: item.comment || "",
                                divisionIds: item.divisionIds || [],
                              });
                              setTypeOpen(true);
                            }}
                          />
                          <IconActionButton
                            action="delete"
                            onClick={async () => {
                              if (!confirm("Устгах уу?")) return;
                              await api(`/api/admin/match-types/${item.id}`, { method: "DELETE" });
                              loadTypes();
                            }}
                          />
                        </ActionCell>
                      </TableCell>
                    </TableRow>
                  ))}
                  {typeTable.visible.length === 0 && <TableEmpty colSpan={4}>Тоглолтын төрөл алга.</TableEmpty>}
                </TableBody>
              </Table>
            </DataTable>
          </TabsContent>
        )}

        {canDivs && (
          <TabsContent value="divisions">
            <DataTable
              search={divQuery}
              onSearchChange={setDivQuery}
              searchPlaceholder="Ангилал хайх..."
              unit="ангилал"
              total={divTable.total}
              page={divTable.page}
              pageCount={divTable.pageCount}
              onPageChange={divTable.setPage}
              pageSize={divTable.pageSize}
              onPageSizeChange={divTable.setPageSize}
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Товчлол</TableHead>
                    <TableHead>Нэр</TableHead>
                    <TableHead>Төрөл</TableHead>
                    <TableHead>Тайлбар</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {divTable.visible.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.abbreviation}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        {linkedTypeLabels(item.id).join(", ") || <span className="text-muted-foreground">Холбоогүй</span>}
                      </TableCell>
                      <TableCell>{item.description || "—"}</TableCell>
                      <TableCell>
                        <ActionCell>
                          <IconActionButton
                            action="edit"
                            onClick={() => {
                              setEditingDiv(item.id);
                              setDivForm({
                                abbreviation: item.abbreviation,
                                name: item.name,
                                description: item.description || "",
                                matchTypeIds: types.filter((type) => (type.divisionIds || []).includes(item.id)).map((type) => type.id),
                              });
                              setDivOpen(true);
                            }}
                          />
                          <IconActionButton
                            action="delete"
                            onClick={async () => {
                              if (!confirm("Устгах уу?")) return;
                              await api(`/api/admin/divisions/${item.id}`, { method: "DELETE" });
                              loadDivisions();
                            }}
                          />
                        </ActionCell>
                      </TableCell>
                    </TableRow>
                  ))}
                  {divTable.visible.length === 0 && <TableEmpty colSpan={5}>Ангилал алга.</TableEmpty>}
                </TableBody>
              </Table>
            </DataTable>
          </TabsContent>
        )}

        <TabsContent value="categories">
          <DataTable
            search={catQuery}
            onSearchChange={setCatQuery}
            searchPlaceholder="Категори хайх..."
            unit="категори"
            total={catTable.total}
            page={catTable.page}
            pageCount={catTable.pageCount}
            onPageChange={catTable.setPage}
            pageSize={catTable.pageSize}
            onPageSizeChange={catTable.setPageSize}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Нэр</TableHead>
                  <TableHead>Дүрэм</TableHead>
                  <TableHead>Сонголт / шилжилт</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {catTable.visible.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.name}</div>
                      {item.isSystem && <div className="text-[11px] text-muted-foreground">IPSC</div>}
                    </TableCell>
                    <TableCell className="max-w-sm whitespace-normal text-sm text-muted-foreground">
                      {item.ruleLabel || item.comment || "—"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {[item.electName && `Сонголт: ${item.electName}`, item.fallbackName && `Хүрэлцэхгүй: ${item.fallbackName}`]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </TableCell>
                    <TableCell>
                      <ActionCell>
                        <IconActionButton
                          action="edit"
                          onClick={() => {
                            setEditingCat(item.id);
                            setCatForm({ name: item.name, comment: item.comment || "" });
                            setCatOpen(true);
                          }}
                        />
                        {!item.isSystem && (
                          <IconActionButton
                            action="delete"
                            onClick={async () => {
                              if (!confirm("Устгах уу?")) return;
                              await api(`/api/admin/person-categories/${item.id}`, { method: "DELETE" });
                              loadCategories();
                            }}
                          />
                        )}
                      </ActionCell>
                    </TableCell>
                  </TableRow>
                ))}
                {catTable.visible.length === 0 && <TableEmpty colSpan={4}>Категори алга.</TableEmpty>}
              </TableBody>
            </Table>
          </DataTable>
        </TabsContent>
      </Tabs>

      <FormDrawer
        open={typeOpen}
        onOpenChange={(next) => { if (!next) closeType(); else setTypeOpen(true); }}
        title={editingType ? "Төрөл засах" : "Шинэ төрөл"}
        footer={
          <>
            <Button variant="outline" onClick={closeType}>Болих</Button>
            <Button onClick={saveType} disabled={typeSaving}>
              {typeSaving ? "Хадгалж байна..." : editingType ? "Шинэчлэх" : "Үүсгэх"}
            </Button>
          </>
        }
      >
        <div className="space-y-1">
          <Label>Нэр</Label>
          <Input autoFocus value={typeForm.name} onChange={(e) => setTypeForm({ ...typeForm, name: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label>Comment</Label>
          <Textarea value={typeForm.comment} onChange={(e) => setTypeForm({ ...typeForm, comment: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Ангилал холбох</Label>
          {divisions.length ? (
            <div className="grid gap-2">
              {divisions.map((item) => (
                <label key={item.id} className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={typeForm.divisionIds.includes(item.id)}
                    onChange={() => setTypeForm({ ...typeForm, divisionIds: toggleId(typeForm.divisionIds, item.id) })}
                    className="size-4 accent-primary"
                  />
                  <span className="font-medium">{item.abbreviation}</span>
                  <span className="text-muted-foreground">— {item.name}</span>
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Эхлээд ангилал нэмнэ үү.</p>
          )}
        </div>
      </FormDrawer>

      <FormDrawer
        open={divOpen}
        onOpenChange={(next) => { if (!next) closeDiv(); else setDivOpen(true); }}
        title={editingDiv ? "Ангилал засах" : "Шинэ ангилал"}
        footer={
          <>
            <Button variant="outline" onClick={closeDiv}>Болих</Button>
            <Button onClick={saveDivision} disabled={divSaving}>
              {divSaving ? "Хадгалж байна..." : editingDiv ? "Шинэчлэх" : "Үүсгэх"}
            </Button>
          </>
        }
      >
        <div className="space-y-1">
          <Label>Товчлол</Label>
          <Input autoFocus value={divForm.abbreviation} onChange={(e) => setDivForm({ ...divForm, abbreviation: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label>Нэр</Label>
          <Input value={divForm.name} onChange={(e) => setDivForm({ ...divForm, name: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label>Тайлбар</Label>
          <Textarea value={divForm.description} onChange={(e) => setDivForm({ ...divForm, description: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Төрөл холбох</Label>
          {types.length ? (
            <div className="grid gap-2">
              {types.map((item) => (
                <label key={item.id} className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={divForm.matchTypeIds.includes(item.id)}
                    onChange={() => setDivForm({ ...divForm, matchTypeIds: toggleId(divForm.matchTypeIds, item.id) })}
                    className="size-4 accent-primary"
                  />
                  {item.name}
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Эхлээд тоглолтын төрөл нэмнэ үү.</p>
          )}
        </div>
      </FormDrawer>

      <FormDrawer
        open={catOpen}
        onOpenChange={(next) => { if (!next) closeCat(); else setCatOpen(true); }}
        title={editingCat ? "Категори засах" : "Шинэ категори"}
        footer={
          <>
            <Button variant="outline" onClick={closeCat}>Болих</Button>
            <Button onClick={saveCategory} disabled={catSaving}>
              {catSaving ? "Хадгалж байна..." : editingCat ? "Шинэчлэх" : "Үүсгэх"}
            </Button>
          </>
        }
      >
        <div className="space-y-1">
          <Label>Нэр</Label>
          <Input
            autoFocus
            value={catForm.name}
            onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
            placeholder="Lady, Grand Junior..."
            disabled={Boolean(editingCat && categories.find((item) => item.id === editingCat)?.isSystem)}
          />
        </div>
        <div className="space-y-1">
          <Label>Comment</Label>
          <Textarea value={catForm.comment} onChange={(e) => setCatForm({ ...catForm, comment: e.target.value })} />
        </div>
      </FormDrawer>
    </Shell>
  );
}
