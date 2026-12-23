"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/shell";
import {
  CalendarDays,
  CreditCard,
  FileText,
  Layers,
  Plus,
  SlidersHorizontal,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { FileUpload } from "@/components/file-upload";
import { api, tugrik } from "@/lib/api";
import { ActionCell, IconActionButton } from "@/components/icon-action-button";
import { DataTable, FilterField, StatusBadge, TableEmpty, useClientTable } from "@/components/data-table";
import { FieldSelect } from "@/components/field-select";
import { DatePicker } from "@/components/date-picker";
import { DateTimePicker } from "@/components/date-time-picker";
import { TimeRangePicker } from "@/components/time-picker";
import { clubDateTimeInput, clubDateTimeLabel, clubDateTimeToIso } from "@/lib/club-time";
import { cn } from "@/lib/utils";
import { emptyFeeSchedule, parseFeeSchedule, FeeScheduleEditor, type FeeSchedule, type ActivityOption } from "@/components/fee-schedule-editor";

type Division = { id: string; abbreviation: string; name: string };
type MatchType = { id: string; name: string; divisionIds?: string[] };
type PersonCategory = {
  id: string;
  name: string;
  code?: string;
  comment?: string;
  ruleLabel?: string;
  electName?: string;
  fallbackName?: string;
};
type DivisionCategoryRow = { divisionId: string; categoryIds: string[] };
type CompetitionLevel = { id: string; name: string; rank?: number };
type StageRow = { number: number; name: string; minShots: number };
type SquadRow = {
  label: string;
  dayLabel: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  finalDayStart: string;
  finalDayEnd: string;
  stageNumbers: number[];
  capacity: number;
};
type ScheduleRow = { day: string; stages: string; date: string; squads: string };
type FactRow = { icon: string; title: string; body: string };

const FACT_ICONS = [
  { value: "group", label: "Баг / group" },
  { value: "location", label: "Байршил" },
  { value: "level", label: "Түвшин" },
  { value: "calendar", label: "Огноо" },
  { value: "target", label: "Стэйж" },
  { value: "shots", label: "Буудалт" },
  { value: "fee", label: "Хураамж" },
  { value: "members", label: "Гишүүд" },
];

type CompetitionForm = {
  title: string;
  subtitle: string;
  eventDate: string;
  eventEndDate: string;
  registrationOpenAt: string;
  registrationCloseAt: string;
  location: string;
  organizer: string;
  capacity: number;
  fee: number;
  feeSchedule: FeeSchedule;
  level: string;
  competitionLevelId: string;
  stageCount: number;
  minShots: number;
  status: string;
  about: string;
  prizes: string;
  rules: string;
  extraInfo: string;
  mdName: string;
  mdPhone: string;
  mdEmail: string;
  squadCapacity: number;
  squadsPerShift: number;
  lateRegistrationNote: string;
  imageUrl: string;
  matchTypeIds: string[];
  divisionIds: string[];
  categories: string[];
  divisionCategories: DivisionCategoryRow[];
  requirements: string[];
  refundPolicy: string[];
  stages: StageRow[];
  squads: SquadRow[];
  schedule: ScheduleRow[];
  facts: FactRow[];
  tags: string[];
};

type Registration = {
  id: string;
  status: string;
  category?: string;
  squadLabel?: string;
  paymentReference?: string;
  feePaid?: number;
  createdAt?: string;
  member?: { id: string; name: string; memberCode: string; phone?: string };
  division?: { abbreviation: string; name: string };
};

const defaultStage = (number: number): StageRow => ({
  number,
  name: `Stage ${number}`,
  minShots: 0,
});

function parseStages(
  raw: StageRow[] | undefined,
  stageCount: number,
  minShots: number
): StageRow[] {
  if (Array.isArray(raw) && raw.length) {
    return raw.map((row, index) => ({
      number: Number(row.number) || index + 1,
      name: String(row.name || `Stage ${index + 1}`),
      minShots: Number(row.minShots) || 0,
    }));
  }
  const count = Math.max(0, Number(stageCount) || 0);
  if (!count) return [];
  const total = Math.max(0, Number(minShots) || 0);
  const base = Math.floor(total / count);
  const extra = total % count;
  return Array.from({ length: count }, (_, i) => ({
    number: i + 1,
    name: `Stage ${i + 1}`,
    minShots: base + (i < extra ? 1 : 0),
  }));
}

function withStageTotals(stages: StageRow[]) {
  const numbered = stages.map((row, index) => ({ ...row, number: index + 1 }));
  return {
    stages: numbered,
    stageCount: numbered.length,
    minShots: numbered.reduce((sum, row) => sum + (Number(row.minShots) || 0), 0),
  };
}

function stageTitle(stage: StageRow) {
  return stage.name?.trim() || `Stage ${stage.number}`;
}

function remapSquadStages(squads: SquadRow[], deletedNumber: number): SquadRow[] {
  return squads.map((row) => ({
    ...row,
    stageNumbers: row.stageNumbers
      .filter((n) => n !== deletedNumber)
      .map((n) => (n > deletedNumber ? n - 1 : n)),
  }));
}

function withDayLabels(squads: SquadRow[]): SquadRow[] {
  const uniqueDates = [...new Set(squads.map((row) => row.date).filter(Boolean))].sort();
  return squads.map((row) => ({
    ...row,
    dayLabel: row.date ? `Day ${uniqueDates.indexOf(row.date) + 1}` : row.dayLabel,
  }));
}

function parseSquads(raw: unknown, defaultCapacity = 8): SquadRow[] {
  if (!Array.isArray(raw)) return [];
  return withDayLabels(
    raw.map((row, index) => {
      const item = (row || {}) as Partial<SquadRow>;
      return {
        label: String(item.label || `SQ${index + 1}`),
        dayLabel: String(item.dayLabel || ""),
        date: String(item.date || ""),
        timeStart: String(item.timeStart || ""),
        timeEnd: String(item.timeEnd || ""),
        finalDayStart: String(item.finalDayStart || ""),
        finalDayEnd: String(item.finalDayEnd || ""),
        stageNumbers: Array.isArray(item.stageNumbers)
          ? item.stageNumbers.map(Number).filter((n) => n > 0)
          : [],
        capacity: Math.max(1, Number(item.capacity) || defaultCapacity),
      };
    })
  );
}

function squadLabelKey(label: string, fallbackIndex?: number) {
  const key = String(label || "").trim().toLowerCase();
  if (key) return key;
  return fallbackIndex == null ? "" : `__blank_${fallbackIndex}`;
}

function groupedSquadsByLabel(squads: SquadRow[]) {
  const order: string[] = [];
  const map = new Map<string, number[]>();
  squads.forEach((squad, index) => {
    const key = squadLabelKey(squad.label, index);
    if (!map.has(key)) {
      order.push(key);
      map.set(key, []);
    }
    map.get(key)!.push(index);
  });
  return order.map((key) => {
    const indexes = map.get(key) || [];
    return {
      key,
      label: squads[indexes[0]]?.label || "",
      indexes,
    };
  });
}

function slotTimeLabel(row: SquadRow) {
  if (row.timeStart || row.timeEnd) return `${row.timeStart || "?"} – ${row.timeEnd || "?"}`;
  return "";
}

function stagesUsedBySquad(squads: SquadRow[], label: string, exceptIndex?: number) {
  const key = squadLabelKey(label);
  const used = new Set<number>();
  squads.forEach((row, index) => {
    if (exceptIndex != null && index === exceptIndex) return;
    if (squadLabelKey(row.label, index) !== key) return;
    for (const number of row.stageNumbers) used.add(number);
  });
  return used;
}

function stageTakenBy(squads: SquadRow[], label: string, stageNumber: number, exceptIndex: number) {
  const key = squadLabelKey(label);
  return squads.find((row, index) => (
    index !== exceptIndex
    && squadLabelKey(row.label, index) === key
    && row.stageNumbers.includes(stageNumber)
  )) || null;
}

function nextUniqueSquadLabel(squads: SquadRow[]) {
  const used = new Set(squads.map((row) => row.label.trim().toLowerCase()));
  let n = 1;
  while (used.has(`sq${n}`)) n += 1;
  return `SQ${n}`;
}

function addTimeHours(time: string, hours: number) {
  const match = /^(\d{1,2}):(\d{2})/.exec(String(time || "").trim());
  const startH = match ? Number(match[1]) : 13;
  const startM = match ? Number(match[2]) : 0;
  const total = Math.min(23 * 60 + 59, Math.max(0, startH * 60 + startM + hours * 60));
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function nextSquad(form: CompetitionForm): SquadRow {
  return {
    label: nextUniqueSquadLabel(form.squads),
    dayLabel: "",
    date: form.eventDate || "",
    timeStart: "09:00",
    timeEnd: "13:00",
    finalDayStart: "",
    finalDayEnd: "",
    stageNumbers: form.stages.map((stage) => stage.number),
    capacity: 8,
  };
}

function nextSquadSlot(form: CompetitionForm, label: string): SquadRow {
  const key = squadLabelKey(label);
  const siblings = form.squads.filter((row, index) => squadLabelKey(row.label, index) === key);
  const last = siblings[siblings.length - 1];
  const used = stagesUsedBySquad(form.squads, label);
  return {
    label,
    dayLabel: last?.dayLabel || "",
    date: last?.date || form.eventDate || "",
    timeStart: last?.timeEnd || "13:00",
    timeEnd: addTimeHours(last?.timeEnd || "13:00", 4),
    finalDayStart: "",
    finalDayEnd: "",
    stageNumbers: form.stages.map((stage) => stage.number).filter((number) => !used.has(number)),
    capacity: last?.capacity || 8,
  };
}

const emptyForm: CompetitionForm = {
  title: "", subtitle: "", eventDate: "", eventEndDate: "", registrationOpenAt: "", registrationCloseAt: "",
  location: "", organizer: "", capacity: 50, fee: 0, feeSchedule: emptyFeeSchedule(), level: "", competitionLevelId: "", stageCount: 0, minShots: 0, status: "upcoming",
  about: "", prizes: "", rules: "", extraInfo: "", mdName: "", mdPhone: "", mdEmail: "",
  squadCapacity: 8, squadsPerShift: 3, lateRegistrationNote: "", imageUrl: "",
  matchTypeIds: [], divisionIds: [], categories: [], divisionCategories: [], requirements: [], refundPolicy: [],
  stages: [], squads: [], schedule: [], facts: [], tags: [],
};

const defaultFact = (): FactRow => ({ icon: "group", title: "", body: "" });

function parseDivisionCategories(
  competition: { divisionIds?: string[]; categories?: string[]; divisionCategories?: DivisionCategoryRow[] },
  personCategories: PersonCategory[]
): DivisionCategoryRow[] {
  const divisionIds = competition.divisionIds || [];
  if (Array.isArray(competition.divisionCategories) && competition.divisionCategories.length) {
    return divisionIds.map((divisionId) => {
      const row = competition.divisionCategories?.find((item) => item.divisionId === divisionId);
      return { divisionId, categoryIds: row?.categoryIds || [] };
    });
  }
  const byName = new Map(personCategories.map((item) => [item.name.toLowerCase(), item.id]));
  const byCode = new Map(personCategories.map((item) => [String(item.code || "").toLowerCase(), item.id]));
  const legacyIds = (competition.categories || [])
    .map((name) => {
      const key = String(name).toLowerCase();
      return byName.get(key) || byCode.get(key === "overall" ? "uncategorized" : key);
    })
    .filter((id): id is string => Boolean(id));
  const categoryIds = legacyIds.length ? legacyIds : personCategories.map((item) => item.id);
  return divisionIds.map((divisionId) => ({ divisionId, categoryIds }));
}

function toDateInput(value?: string | null) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    confirmed: "bg-emerald-600/90 text-white hover:bg-emerald-600",
    paid: "bg-emerald-600/90 text-white hover:bg-emerald-600",
    waitlist: "bg-amber-600/90 text-white hover:bg-amber-600",
    pending: "bg-amber-600/90 text-white hover:bg-amber-600",
    cancelled: "bg-muted text-muted-foreground",
  };
  return <Badge className={cn("text-[11px] px-2 py-0.5 font-normal tracking-wide", map[status] || "bg-secondary")}>{status}</Badge>;
}

export default function CompetitionDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [form, setForm] = useState<CompetitionForm>(emptyForm);
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [matchTypes, setMatchTypes] = useState<MatchType[]>([]);
  const [levels, setLevels] = useState<CompetitionLevel[]>([]);
  const [activities, setActivities] = useState<ActivityOption[]>([]);
  const [personCategories, setPersonCategories] = useState<PersonCategory[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [joined, setJoined] = useState(0);
  const [published, setPublished] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [regSearch, setRegSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const load = useCallback(async () => {
    const [compRes, lookupRes, regRes] = await Promise.all([
      api<{ competition: CompetitionForm & { joined?: number; matchTypeId?: string; published?: boolean; competitionLevelId?: string } }>(`/api/admin/competitions/${id}`),
      api<{ divisions: Division[]; matchTypes: MatchType[]; competitionLevels?: CompetitionLevel[]; activities?: ActivityOption[]; personCategories?: PersonCategory[] }>("/api/admin/lookups"),
      api<{ registrations: Registration[] }>(`/api/admin/competitions/${id}/registrations`),
    ]);
    const c = compRes.competition;
    const loadedCategories = lookupRes.personCategories || [];
    setForm({
      title: c.title || "",
      subtitle: c.subtitle || "",
      eventDate: toDateInput(c.eventDate as string),
      eventEndDate: toDateInput(c.eventEndDate as string),
      registrationOpenAt: clubDateTimeInput(c.registrationOpenAt as string),
      registrationCloseAt: clubDateTimeInput(c.registrationCloseAt as string),
      location: c.location || "",
      organizer: c.organizer || "",
      capacity: c.capacity ?? 50,
      fee: c.fee ?? 0,
      feeSchedule: parseFeeSchedule(c.feeSchedule),
      level: c.level || "",
      competitionLevelId: c.competitionLevelId || "",
      ...withStageTotals(parseStages(c.stages as StageRow[] | undefined, c.stageCount ?? 0, c.minShots ?? 0)),
      status: c.status || "upcoming",
      about: c.about || "",
      prizes: c.prizes || "",
      rules: c.rules || "",
      extraInfo: c.extraInfo || "",
      mdName: c.mdName || "",
      mdPhone: c.mdPhone || "",
      mdEmail: c.mdEmail || "",
      squadCapacity: c.squadCapacity ?? 8,
      squadsPerShift: c.squadsPerShift ?? 3,
      lateRegistrationNote: c.lateRegistrationNote || "",
      imageUrl: c.imageUrl || "",
      matchTypeIds: c.matchTypeIds?.length ? c.matchTypeIds : (c.matchTypeId ? [c.matchTypeId] : []),
      divisionIds: c.divisionIds || [],
      categories: c.categories || [],
      divisionCategories: parseDivisionCategories(c, loadedCategories),
      requirements: c.requirements || [],
      refundPolicy: c.refundPolicy || [],
      squads: parseSquads(c.squads, c.squadCapacity ?? 8),
      schedule: (c.schedule as ScheduleRow[])?.length ? (c.schedule as ScheduleRow[]) : [],
      facts: ((c.facts as FactRow[]) || []).map((f) => ({
        icon: f.icon || "group",
        title: f.title || "",
        body: f.body || "",
      })),
      tags: (c.tags as string[]) || [],
    });
    setJoined(c.joined ?? 0);
    setPublished(c.published !== false);
    setDivisions(lookupRes.divisions);
    setMatchTypes(lookupRes.matchTypes);
    setLevels(lookupRes.competitionLevels || []);
    setActivities((lookupRes.activities || []).map((item) => ({ id: item.id, name: item.name })));
    setPersonCategories(loadedCategories);
    setRegistrations(regRes.registrations);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    load().catch((e) => toast.error(e.message));
  }, [load]);

  async function setPublishedState(next: boolean) {
    setPublishing(true);
    try {
      await api(`/api/admin/competitions/${id}/${next ? "publish" : "unpublish"}`, { method: "POST" });
      toast.success(next ? "Нийтэллээ. Апп дээр харагдана." : "Ноорог болголоо.");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    } finally {
      setPublishing(false);
    }
  }

  async function save() {
    try {
      const payload = {
        ...form,
        eventDate: form.eventDate || null,
        eventEndDate: form.eventEndDate || null,
        registrationOpenAt: clubDateTimeToIso(form.registrationOpenAt),
        registrationCloseAt: clubDateTimeToIso(form.registrationCloseAt),
        feeSchedule: {
          ...form.feeSchedule,
          windows: (form.feeSchedule?.windows || []).map((row) => ({
            ...row,
            until: clubDateTimeToIso(row.until),
          })),
        },
        matchTypeIds: form.matchTypeIds,
      };
      await api(`/api/admin/competitions/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      toast.success("Хадгаллаа");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    }
  }

  async function updateRegistrationStatus(regId: string, status: string) {
    try {
      await api(`/api/admin/competitions/${id}/registrations/${regId}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      toast.success("Шинэчлэгдлээ");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    }
  }

  async function deleteRegistration(regId: string, memberName?: string) {
    const label = memberName ? `"${memberName}"` : "Энэ оролцогчийг";
    if (!confirm(`${label} бүртгэлээс бүрмөсөн устгах уу? Гишүүн дахин бүртгүүлэх боломжтой болно.`)) return;
    try {
      await api(`/api/admin/competitions/${id}/registrations/${regId}`, { method: "DELETE" });
      toast.success("Устгалаа");
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Алдаа");
    }
  }

  function patchSquad(index: number, patch: Partial<SquadRow>) {
    setForm((current) => {
      const squads = current.squads.map((row, i) => {
        if (i !== index) return row;
        const next = { ...row, ...patch };
        if (patch.label !== undefined) {
          const used = stagesUsedBySquad(current.squads, patch.label, index);
          next.stageNumbers = next.stageNumbers.filter((n) => !used.has(n));
        }
        return next;
      });
      return { ...current, squads: patch.date !== undefined ? withDayLabels(squads) : squads };
    });
  }

  function renameSquadGroup(indexes: number[], label: string) {
    setForm((current) => {
      const destUsed = new Set<number>();
      current.squads.forEach((row, i) => {
        if (indexes.includes(i)) return;
        if (squadLabelKey(row.label, i) !== squadLabelKey(label)) return;
        for (const number of row.stageNumbers) destUsed.add(number);
      });
      const remaining = new Set(destUsed);
      const squads = current.squads.map((row, i) => {
        if (!indexes.includes(i)) return row;
        const stageNumbers = row.stageNumbers.filter((n) => !remaining.has(n));
        for (const number of stageNumbers) remaining.add(number);
        return { ...row, label };
      });
      return { ...current, squads };
    });
  }

  function addSquadSlot(label: string) {
    const used = stagesUsedBySquad(form.squads, label);
    if (form.stages.length && form.stages.every((stage) => used.has(stage.number))) {
      toast.message("Энэ скуадын бүх стэйж хуваарилсан. Өөр цаг дээрх стэйжийг болиулаад энд сонгоно.");
    }
    setForm((current) => ({
      ...current,
      squads: withDayLabels([...current.squads, nextSquadSlot(current, label)]),
    }));
  }

  function setSquadGroupCapacity(indexes: number[], capacity: number) {
    const n = Math.max(1, Math.min(500, Math.round(Number(capacity) || 1)));
    setForm((current) => ({
      ...current,
      squads: current.squads.map((row, i) => (indexes.includes(i) ? { ...row, capacity: n } : row)),
    }));
  }

  function deleteSquadIndexes(indexes: number[]) {
    const remove = new Set(indexes);
    setForm((current) => ({
      ...current,
      squads: withDayLabels(current.squads.filter((_, i) => !remove.has(i))),
    }));
  }

  function toggleSquadStage(index: number, stageNumber: number) {
    setForm((current) => {
      const row = current.squads[index];
      if (!row) return current;
      const has = row.stageNumbers.includes(stageNumber);
      if (!has && stageTakenBy(current.squads, row.label, stageNumber, index)) return current;
      const squads = current.squads.map((item, i) => {
        if (i !== index) return item;
        const stageNumbers = has
          ? item.stageNumbers.filter((n) => n !== stageNumber)
          : [...item.stageNumbers, stageNumber].sort((a, b) => a - b);
        return { ...item, stageNumbers };
      });
      return { ...current, squads };
    });
  }

  function allowedDivisionIds(matchTypeIds: string[]) {
    const ids = new Set<string>();
    for (const type of matchTypes) {
      if (!matchTypeIds.includes(type.id)) continue;
      for (const divisionId of type.divisionIds || []) ids.add(divisionId);
    }
    return ids;
  }

  function toggleMatchType(matchTypeId: string) {
    setForm((f) => {
      const matchTypeIds = f.matchTypeIds.includes(matchTypeId)
        ? f.matchTypeIds.filter((id) => id !== matchTypeId)
        : [...f.matchTypeIds, matchTypeId];
      const allowed = allowedDivisionIds(matchTypeIds);
      const divisionIds = f.divisionIds.filter((id) => allowed.has(id));
      return {
        ...f,
        matchTypeIds,
        divisionIds,
        divisionCategories: f.divisionCategories.filter((row) => divisionIds.includes(row.divisionId)),
      };
    });
  }

  function setDivisionCategoryIds(divisionId: string, categoryIds: string[]) {
    setForm((f) => ({
      ...f,
      divisionCategories: [
        ...f.divisionCategories.filter((row) => row.divisionId !== divisionId),
        { divisionId, categoryIds },
      ],
    }));
  }

  function toggleDivision(divisionId: string) {
    setForm((f) => {
      const selected = f.divisionIds.includes(divisionId);
      if (selected) {
        return {
          ...f,
          divisionIds: f.divisionIds.filter((d) => d !== divisionId),
          divisionCategories: f.divisionCategories.filter((row) => row.divisionId !== divisionId),
        };
      }
      return {
        ...f,
        divisionIds: [...f.divisionIds, divisionId],
        divisionCategories: [
          ...f.divisionCategories.filter((row) => row.divisionId !== divisionId),
          { divisionId, categoryIds: [] },
        ],
      };
    });
  }

  function toggleDivisionCategory(divisionId: string, categoryId: string) {
    setForm((f) => {
      if (!f.divisionIds.includes(divisionId)) return f;
      const current = f.divisionCategories.find((row) => row.divisionId === divisionId);
      const categoryIds = current?.categoryIds || [];
      const nextIds = categoryIds.includes(categoryId)
        ? categoryIds.filter((id) => id !== categoryId)
        : [...categoryIds, categoryId];
      return {
        ...f,
        divisionCategories: [
          ...f.divisionCategories.filter((row) => row.divisionId !== divisionId),
          { divisionId, categoryIds: nextIds },
        ],
      };
    });
  }

  function selectAllDivisionCategories(divisionId: string) {
    setDivisionCategoryIds(divisionId, personCategories.map((item) => item.id));
  }

  function clearDivisionCategories(divisionId: string) {
    setDivisionCategoryIds(divisionId, []);
  }

  function listField(key: "requirements" | "refundPolicy", value: string) {
    setForm((f) => ({
      ...f,
      [key]: value.split("\n").map((s) => s.trim()).filter(Boolean),
    }));
  }

  const selectedMatchTypes = useMemo(
    () => matchTypes.filter((type) => form.matchTypeIds.includes(type.id)),
    [matchTypes, form.matchTypeIds]
  );

  const divisionsByType = useMemo(
    () => selectedMatchTypes.map((type) => ({
      type,
      divisions: divisions.filter((division) => (type.divisionIds || []).includes(division.id)),
    })),
    [selectedMatchTypes, divisions]
  );

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r) => {
      if (statusFilter === "confirmed" && r.status !== "confirmed" && r.status !== "paid") return false;
      if (statusFilter === "waitlist" && r.status !== "waitlist" && r.status !== "pending") return false;
      if (statusFilter === "cancelled" && r.status !== "cancelled") return false;
      if (!regSearch.trim()) return true;
      const q = regSearch.toLowerCase();
      const name = r.member?.name?.toLowerCase() || "";
      const code = r.member?.memberCode?.toLowerCase() || "";
      const squad = r.squadLabel?.toLowerCase() || "";
      const phone = r.member?.phone?.toLowerCase() || "";
      const division = r.division?.abbreviation?.toLowerCase() || "";
      return name.includes(q) || code.includes(q) || squad.includes(q) || phone.includes(q) || division.includes(q);
    });
  }, [registrations, statusFilter, regSearch]);
  const registrationTable = useClientTable(filteredRegistrations, { resetKey: `${regSearch}|${statusFilter}` });

  if (loading) {
    return (
      <Shell>
        <div className="text-muted-foreground">Уншиж байна...</div>
      </Shell>
    );
  }

  const totalPaid = registrations
    .filter((r) => r.status === "confirmed" || r.status === "paid")
    .reduce((sum, r) => sum + (r.feePaid || 0), 0);

  return (
    <Shell>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <Link href="/competitions" className="text-sm text-muted-foreground hover:text-primary">← Тэмцээний жагсаалт</Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{form.title || "Тэмцээн"}</h1>
            <StatusBadge active={published} activeLabel="Нийтэлсэн" inactiveLabel="Ноорог" />
          </div>
          <p className="text-base text-muted-foreground">{joined}/{form.capacity} оролцогч · {tugrik(form.fee)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="h-10 px-5 !bg-emerald-600 text-white hover:!bg-emerald-500" onClick={save}>Хадгалах</Button>
          <Link href={`/competitions/${id}/scoring`} className={buttonVariants({ variant: "outline", className: "h-10 px-5" })}>
            <Trophy className="size-4" /> Оноо & үр дүн
          </Link>
          {published ? (
            <Button variant="outline" className="h-10 px-5" disabled={publishing} onClick={() => setPublishedState(false)}>
              {publishing ? "Хадгалж байна..." : "Ноорог болгох"}
            </Button>
          ) : (
            <Button className="h-10 px-5" disabled={publishing} onClick={() => setPublishedState(true)}>
              {publishing ? "Нийтэлж байна..." : "Нийтлэх"}
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="basic" className="gap-6">
        <TabsList
          variant="line"
          className="mb-6 flex w-full flex-wrap items-center justify-start gap-1 border-b border-border"
        >
          <TabsTrigger value="basic">
            <SlidersHorizontal className="size-4" />
            Үндсэн
          </TabsTrigger>
          <TabsTrigger value="stages">
            <Target className="size-4" />
            Stage
          </TabsTrigger>
          <TabsTrigger value="divisions">
            <Layers className="size-4" />
            Ангилал
          </TabsTrigger>
          <TabsTrigger value="squads">
            <CalendarDays className="size-4" />
            Скуад & хуваарь
          </TabsTrigger>
          <TabsTrigger value="content">
            <FileText className="size-4" />
            Агуулга
          </TabsTrigger>
          <TabsTrigger value="registration">
            <CreditCard className="size-4" />
            Бүртгэл & хураамж
          </TabsTrigger>
          <TabsTrigger value="competitors">
            <Users className="size-4" />
            Оролцогчид
            <span className="ml-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
              {registrations.length}
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="mt-2">
          <Card>
            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <div className="space-y-1 md:col-span-2"><Label>Нэр</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div className="space-y-1 md:col-span-2">
                <Label>Match type</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {matchTypes.map((m) => (
                    <label
                      key={m.id}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={form.matchTypeIds.includes(m.id)}
                        onChange={() => toggleMatchType(m.id)}
                        className="size-4 accent-primary"
                      />
                      {m.name}
                    </label>
                  ))}
                </div>
                {!matchTypes.length && (
                  <p className="text-sm text-muted-foreground">
                    <Link href="/match-types" className="text-primary underline">Тоглолтын төрөл</Link> нэмнэ үү.
                  </p>
                )}
              </div>
              <div className="space-y-1"><Label>Тэмцээн эхлэх</Label><DatePicker value={form.eventDate} onChange={(eventDate) => setForm({ ...form, eventDate })} /></div>
              <div className="space-y-1"><Label>Тэмцээн дуусах</Label><DatePicker value={form.eventEndDate} onChange={(eventEndDate) => setForm({ ...form, eventEndDate })} /></div>
              <div className="space-y-1">
                <Label>Бүртгэл нээгдэх огноо & цаг</Label>
                <DateTimePicker value={form.registrationOpenAt} onChange={(registrationOpenAt) => setForm({ ...form, registrationOpenAt })} />
              </div>
              <div className="space-y-1">
                <Label>Бүртгэл хаагдах огноо & цаг</Label>
                <DateTimePicker value={form.registrationCloseAt} onChange={(registrationCloseAt) => setForm({ ...form, registrationCloseAt })} />
              </div>
              <div className="space-y-1"><Label>Байршил</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
              <div className="space-y-1"><Label>Зохион байгуулагч</Label><Input value={form.organizer} onChange={(e) => setForm({ ...form, organizer: e.target.value })} /></div>
              <div className="space-y-1">
                <Label>Түвшин</Label>
                <FieldSelect
                  value={form.competitionLevelId}
                  onChange={(competitionLevelId) => {
                    const selected = levels.find((item) => item.id === competitionLevelId);
                    setForm({ ...form, competitionLevelId, level: selected?.name || "" });
                  }}
                >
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
              <div className="space-y-1 md:col-span-2">
                <FileUpload label="Зураг" folder="prime/competitions" value={form.imageUrl} onChange={(imageUrl) => setForm({ ...form, imageUrl })} />
              </div>
              <div className="space-y-1"><Label>MD нэр</Label><Input value={form.mdName} onChange={(e) => setForm({ ...form, mdName: e.target.value })} /></div>
              <div className="space-y-1"><Label>MD утас</Label><Input value={form.mdPhone} onChange={(e) => setForm({ ...form, mdPhone: e.target.value })} /></div>
              <div className="space-y-1 md:col-span-2"><Label>MD имэйл</Label><Input value={form.mdEmail} onChange={(e) => setForm({ ...form, mdEmail: e.target.value })} /></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stages" className="mt-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <div>
                <CardTitle>Stage</CardTitle>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {form.stageCount} стэйж · {form.minShots} мин. буудалт
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setForm({
                  ...form,
                  ...withStageTotals([...form.stages, defaultStage(form.stages.length + 1)]),
                })}
              >
                + Нэмэх
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {form.stages.map((stage, i) => (
                <div key={i} className="grid gap-2 rounded-lg border p-3 md:grid-cols-[4.5rem_1fr_8rem_auto]">
                  <div className="space-y-1">
                    <Label>№</Label>
                    <Input value={stage.number} readOnly className="bg-muted" />
                  </div>
                  <div className="space-y-1">
                    <Label>Нэр</Label>
                    <Input
                      value={stage.name}
                      onChange={(e) => {
                        const stages = [...form.stages];
                        stages[i] = { ...stage, name: e.target.value };
                        setForm({ ...form, ...withStageTotals(stages) });
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Мин. буудалт</Label>
                    <Input
                      type="number"
                      min={0}
                      value={stage.minShots}
                      onChange={(e) => {
                        const stages = [...form.stages];
                        stages[i] = { ...stage, minShots: Number(e.target.value) };
                        setForm({ ...form, ...withStageTotals(stages) });
                      }}
                    />
                  </div>
                  <div className="flex items-end">
                    <IconActionButton
                      action="delete"
                      onClick={() => setForm({
                        ...form,
                        ...withStageTotals(form.stages.filter((_, j) => j !== i)),
                        squads: remapSquadStages(form.squads, stage.number),
                      })}
                    />
                  </div>
                </div>
              ))}
              {!form.stages.length && (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Стэйж алга. «Нэмэх» дарж Stage 1, 2… нэмнэ үү. Стэйжийн тоо болон мин. буудалт эндээс гарна.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="divisions" className="mt-2">
          <Card>
            <CardHeader>
              <CardTitle>Division болон категори</CardTitle>
              <p className="text-sm text-muted-foreground">
                Эхлээд division сонгоод, дараа нь division бүр дээр категорио тохируулна. Нэг нэгээр тэмдэглэхийн оронд «Бүгдийг сонгох» ашиглаж болно.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {!form.matchTypeIds.length ? (
                <p className="text-sm text-muted-foreground">
                  Эхлээд Үндсэн хэсэгт тоглолтын төрөл сонгоно уу.
                </p>
              ) : !divisionsByType.some((group) => group.divisions.length) ? (
                <p className="text-sm text-muted-foreground">
                  Сонгосон төрөлд ангилал холбоогүй байна.{" "}
                  <Link href="/match-types" className="text-primary underline">Төрөл, ангилал</Link>
                  {" "}хуудаснаа холбоно уу.
                </p>
              ) : (
                <div className="space-y-6">
                  {divisionsByType.map(({ type, divisions: typeDivisions }) => (
                    <div key={type.id} className="space-y-4 rounded-xl border p-4">
                      <div className="text-sm font-medium">{type.name}</div>
                      {typeDivisions.length ? (
                        <>
                          <div className="space-y-2">
                            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                              1. Division сонгох
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {typeDivisions.map((d) => {
                                const selected = form.divisionIds.includes(d.id);
                                return (
                                  <label
                                    key={d.id}
                                    className={cn(
                                      "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                                      selected
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-background hover:bg-muted/50",
                                    )}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={selected}
                                      onChange={() => toggleDivision(d.id)}
                                      className="size-4 accent-primary"
                                    />
                                    <span className="font-medium">
                                      {d.abbreviation} — {d.name}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          {form.divisionIds.some((id) => typeDivisions.some((d) => d.id === id)) ? (
                            <div className="space-y-4 border-t pt-4">
                              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                2. Категори сонгох
                              </div>
                              {!personCategories.length ? (
                                <p className="text-sm text-muted-foreground">
                                  <Link href="/match-types?tab=categories" className="text-primary underline">Категори</Link> нэмнэ үү.
                                </p>
                              ) : (
                                typeDivisions
                                  .filter((d) => form.divisionIds.includes(d.id))
                                  .map((d) => {
                                    const checkedIds =
                                      form.divisionCategories.find((row) => row.divisionId === d.id)?.categoryIds || [];
                                    const allSelected =
                                      personCategories.length > 0
                                      && checkedIds.length === personCategories.length;
                                    return (
                                      <div
                                        key={d.id}
                                        className="space-y-3 rounded-xl border border-primary/25 bg-primary/5 p-3"
                                      >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <div className="text-sm font-semibold">
                                            {d.abbreviation} — {d.name}
                                          </div>
                                          <div className="flex flex-wrap gap-2">
                                            <Button
                                              type="button"
                                              size="sm"
                                              variant="outline"
                                              disabled={allSelected}
                                              onClick={() => selectAllDivisionCategories(d.id)}
                                            >
                                              Бүгдийг сонгох
                                            </Button>
                                            <Button
                                              type="button"
                                              size="sm"
                                              variant="outline"
                                              disabled={!checkedIds.length}
                                              onClick={() => clearDivisionCategories(d.id)}
                                            >
                                              Бүгдийг хасах
                                            </Button>
                                          </div>
                                        </div>
                                        <div className="grid gap-2 sm:grid-cols-2">
                                          {personCategories.map((cat) => (
                                            <label
                                              key={cat.id}
                                              className="flex cursor-pointer items-start gap-2 rounded-lg border bg-background px-3 py-2 text-sm"
                                            >
                                              <input
                                                type="checkbox"
                                                checked={checkedIds.includes(cat.id)}
                                                onChange={() => toggleDivisionCategory(d.id, cat.id)}
                                                className="mt-0.5 size-4 accent-primary"
                                              />
                                              <span>
                                                <span className="font-medium">{cat.name}</span>
                                                {cat.ruleLabel && (
                                                  <span className="block text-[11px] text-muted-foreground">{cat.ruleLabel}</span>
                                                )}
                                                {(cat.electName || cat.fallbackName) && (
                                                  <span className="block text-[11px] text-muted-foreground">
                                                    {cat.electName ? `Сонголт: ${cat.electName}` : ""}
                                                    {cat.electName && cat.fallbackName ? " · " : ""}
                                                    {cat.fallbackName ? `Хүрэлцэхгүй: ${cat.fallbackName}` : ""}
                                                  </span>
                                                )}
                                              </span>
                                            </label>
                                          ))}
                                        </div>
                                      </div>
                                    );
                                  })
                              )}
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground border-t pt-4">
                              Division сонгоход категорийн жагсаалт энд гарна.
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-sm text-muted-foreground">Энэ төрөлд ангилал холбоогүй.</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="squads" className="mt-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <div>
                <CardTitle>Скуад & хуваарь</CardTitle>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Нэг скуад нэг стэйжийг нэг л удаа явна. Цаг нэмээд үлдсэн стэйжээ хуваана.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setForm((current) => ({
                  ...current,
                  squads: withDayLabels([...current.squads, nextSquad(current)]),
                }))}
              >
                <Plus className="size-4" />
                Скуад нэмэх
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {groupedSquadsByLabel(form.squads).map((group) => {
                const assigned = new Set(group.indexes.flatMap((idx) => form.squads[idx]?.stageNumbers || []));
                const totalStages = form.stages.length;
                const first = form.squads[group.indexes[0]];
                const squadLabel = first?.label || group.label;
                return (
                  <div key={group.key} className="space-y-3 rounded-xl border p-4">
                    <div className="flex flex-wrap items-end gap-2">
                      <div className="w-28 space-y-1">
                        <Label>Скуад</Label>
                        <Input
                          placeholder="SQ1"
                          value={group.label}
                          onChange={(e) => renameSquadGroup(group.indexes, e.target.value)}
                        />
                      </div>
                      <div className="w-28 space-y-1">
                        <Label>Хүний тоо</Label>
                        <Input
                          type="number"
                          min={1}
                          max={500}
                          value={first?.capacity ?? 8}
                          onChange={(e) => setSquadGroupCapacity(group.indexes, Number(e.target.value))}
                        />
                      </div>
                      <p className="mb-2 flex-1 text-xs text-muted-foreground">
                        {group.indexes.length} цаг
                        {totalStages > 0 && ` · стэйж ${assigned.size}/${totalStages}`}
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => addSquadSlot(squadLabel || nextUniqueSquadLabel(form.squads))}
                      >
                        <Plus className="size-4" />
                        Цаг нэмэх
                      </Button>
                      <IconActionButton
                        action="delete"
                        onClick={() => deleteSquadIndexes(group.indexes)}
                      />
                    </div>
                    {group.indexes.map((i, slotIndex) => {
                      const sq = form.squads[i];
                      if (!sq) return null;
                      const takenElsewhere = new Set(
                        group.indexes
                          .filter((idx) => idx !== i)
                          .flatMap((idx) => form.squads[idx]?.stageNumbers || []),
                      );
                      const available = form.stages
                        .map((stage) => stage.number)
                        .filter((number) => !takenElsewhere.has(number));
                      const allAvailableSelected = available.length > 0
                        && available.every((number) => sq.stageNumbers.includes(number));
                      return (
                        <div key={`${group.key}-${i}`} className="space-y-3 rounded-lg border bg-muted/30 p-3">
                          <div className="flex flex-wrap items-end gap-2">
                            <div className="min-w-36 flex-1 space-y-1">
                              <Label>Огноо {sq.dayLabel ? `· ${sq.dayLabel}` : ""}</Label>
                              <DatePicker
                                value={sq.date}
                                minDate={form.eventDate || undefined}
                                maxDate={form.eventEndDate || form.eventDate || undefined}
                                onChange={(date) => patchSquad(i, { date })}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label>Цаг {slotIndex + 1}</Label>
                              <TimeRangePicker
                                start={sq.timeStart}
                                end={sq.timeEnd}
                                onStart={(timeStart) => patchSquad(i, { timeStart })}
                                onEnd={(timeEnd) => patchSquad(i, { timeEnd })}
                              />
                            </div>
                            {group.indexes.length > 1 && (
                              <IconActionButton
                                action="delete"
                                onClick={() => deleteSquadIndexes([i])}
                              />
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <Label>Стэйж</Label>
                              {form.stages.length > 0 && available.length > 0 && (
                                <button
                                  type="button"
                                  className="text-xs text-primary hover:underline"
                                  onClick={() => patchSquad(i, {
                                    stageNumbers: allAvailableSelected ? [] : available,
                                  })}
                                >
                                  {allAvailableSelected ? "Болих" : "Үлдсэнийг сонгох"}
                                </button>
                              )}
                            </div>
                            {form.stages.length ? (
                              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {form.stages.map((stage) => {
                                  const checked = sq.stageNumbers.includes(stage.number);
                                  const takenIndex = !checked
                                    ? group.indexes.find((idx) => idx !== i && form.squads[idx]?.stageNumbers.includes(stage.number))
                                    : undefined;
                                  const taken = takenIndex == null ? null : form.squads[takenIndex];
                                  return (
                                    <label
                                      key={stage.number}
                                      className={cn(
                                        "flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm",
                                        taken ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                                      )}
                                      title={taken ? `${taken.label} · ${slotTimeLabel(taken)} дээр сонгосон` : undefined}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        disabled={Boolean(taken)}
                                        onChange={() => toggleSquadStage(i, stage.number)}
                                        className="size-4 accent-primary"
                                      />
                                      <span>
                                        <span className="font-medium">{stageTitle(stage)}</span>
                                        {stage.minShots > 0 && (
                                          <span className="ml-1 text-[11px] text-muted-foreground">
                                            {stage.minShots} буудалт
                                          </span>
                                        )}
                                        {taken && (
                                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                                            {slotTimeLabel(taken) || taken.date} дээр
                                          </span>
                                        )}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">
                                Эхлээд <span className="font-medium">Stage</span> таб дээр стэйж нэмнэ үү. Скуадын стэйжүүд тэндээс гарна.
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
              {!form.squads.length && (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Скуад алга. «Скуад нэмэх» дарж SQ1, SQ2… үүсгээд цаг, стэйжээ хуваана уу.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="mt-2 space-y-4">
          <Card>
            <CardHeader><CardTitle>Тэмцээний дэлгэрэнгүй агуулга</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
              <div className="space-y-1"><Label>Тэмцээний тухай</Label><Textarea rows={4} value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} /></div>
              <div className="space-y-1"><Label>Шагналт байрууд</Label><Textarea rows={4} value={form.prizes} onChange={(e) => setForm({ ...form, prizes: e.target.value })} /></div>
              <div className="space-y-1"><Label>Дүрэм</Label><Textarea rows={4} value={form.rules} onChange={(e) => setForm({ ...form, rules: e.target.value })} /></div>
              <div className="space-y-1"><Label>Нэмэлт мэдээлэл</Label><Textarea rows={3} value={form.extraInfo} onChange={(e) => setForm({ ...form, extraInfo: e.target.value })} /></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Онцлох баримтууд (Facts)</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Вэбсайтын тэмцээний хуудсанд харагдах товч мэдээллийн картууд</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setForm({ ...form, facts: [...form.facts, defaultFact()] })}
              >
                + Баримт нэмэх
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {form.facts.map((fact, idx) => (
                <div key={idx} className="grid gap-2 rounded-lg border p-3 md:grid-cols-3">
                  <FieldSelect
                    value={fact.icon}
                    onChange={(icon) => {
                      const facts = [...form.facts];
                      facts[idx] = { ...fact, icon };
                      setForm({ ...form, facts });
                    }}
                  >
                    {FACT_ICONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </FieldSelect>
                  <Input
                    placeholder="Гарчиг"
                    value={fact.title}
                    onChange={(e) => {
                      const facts = [...form.facts];
                      facts[idx] = { ...fact, title: e.target.value };
                      setForm({ ...form, facts });
                    }}
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Тайлбар"
                      value={fact.body}
                      onChange={(e) => {
                        const facts = [...form.facts];
                        facts[idx] = { ...fact, body: e.target.value };
                        setForm({ ...form, facts });
                      }}
                    />
                    <IconActionButton
                      action="delete"
                      onClick={() => setForm({ ...form, facts: form.facts.filter((_, j) => j !== idx) })}
                    />
                  </div>
                </div>
              ))}
              {!form.facts.length && (
                <p className="text-center py-4 text-xs text-muted-foreground">Баримт бүртгэгдээгүй байна</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registration" className="mt-2 space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <Label className="text-xs text-muted-foreground">Үндсэн хураамж (₮)</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.fee}
                  onChange={(e) => setForm({ ...form, fee: Number(e.target.value) })}
                  className="mt-1 h-9 font-heading text-xl text-primary"
                />
                <div className="mt-1 text-xs text-muted-foreground">Цонхны хөнгөлөлт/пеналти энэ дүнгээс тооцно</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Label className="text-xs text-muted-foreground">Оролцогчдын багтаамж</Label>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-heading text-2xl tabular-nums">{joined} /</span>
                  <Input
                    type="number"
                    min={0}
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
                    className="h-9 w-24 px-2 font-heading text-xl"
                  />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {form.capacity > joined ? `${form.capacity - joined} сул суудалтай` : "Дүүрсэн"}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-xs text-muted-foreground">Төлбөр төлөгдсөн дүн</div>
                <div className="mt-1 text-2xl font-semibold tabular-nums text-primary">{tugrik(totalPaid)}</div>
                <div className="text-xs text-muted-foreground">
                  {registrations.filter((r) => r.status === "confirmed" || r.status === "paid").length} баталгаажсан бүртгэлээс
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Бүртгэл ба хураамжийн тохиргоо</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-5 md:grid-cols-2">
              <p className="md:col-span-2 text-sm text-muted-foreground">
                {form.registrationOpenAt || form.registrationCloseAt
                  ? `Бүртгэл: ${clubDateTimeLabel(form.registrationOpenAt) || "—"} → ${clubDateTimeLabel(form.registrationCloseAt) || "хаагдахгүй"}. Огноог Үндсэн хэсэгт засна.`
                  : "Бүртгэл нээгдэх/хаагдах огноог Үндсэн хэсэгт засна."}
              </p>
              <FeeScheduleEditor
                fee={form.fee}
                closeAt={form.registrationCloseAt}
                activities={activities}
                value={form.feeSchedule}
                onChange={(feeSchedule) => setForm({ ...form, feeSchedule })}
              />
              <div className="space-y-1 md:col-span-2">
                <Label>Хоцорсон бүртгэлийн тайлбар / журам</Label>
                <Textarea
                  rows={2}
                  value={form.lateRegistrationNote}
                  onChange={(e) => setForm({ ...form, lateRegistrationNote: e.target.value })}
                  placeholder="Бүртгэлийн хугацаа дууссаны дараах нөхцөл..."
                />
              </div>
              <div className="space-y-1">
                <Label>Анхаарах шаардлага (мөр бүрт нэг)</Label>
                <Textarea
                  rows={4}
                  value={form.requirements.join("\n")}
                  onChange={(e) => listField("requirements", e.target.value)}
                  placeholder="Буудлагын үнэмлэхтэй байх&#10;Хамгаалалтын шил зүүх"
                />
              </div>
              <div className="space-y-1">
                <Label>Буцаалтын нөхцөл (мөр бүрт нэг)</Label>
                <Textarea
                  rows={4}
                  value={form.refundPolicy.join("\n")}
                  onChange={(e) => listField("refundPolicy", e.target.value)}
                  placeholder="Тэмцээнээс 48 цагийн өмнө 100% буцаана"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitors" className="mt-2">
              <DataTable
                search={regSearch}
                onSearchChange={setRegSearch}
                searchPlaceholder="Хайх (нэр, ID, скуад)..."
                unit="оролцогч"
                total={registrationTable.total}
                page={registrationTable.page}
                pageCount={registrationTable.pageCount}
                onPageChange={registrationTable.setPage}
                pageSize={registrationTable.pageSize}
                onPageSizeChange={registrationTable.setPageSize}
                hasActiveFilters={statusFilter !== "all" || Boolean(regSearch.trim())}
                onClear={() => {
                  setStatusFilter("all");
                  setRegSearch("");
                }}
                filters={
                  <FilterField label="Төлөв" className="w-52">
                    <FieldSelect value={statusFilter} onChange={setStatusFilter}>
                      <option value="all">Бүгд ({registrations.length})</option>
                      <option value="confirmed">Баталгаажсан ({registrations.filter((r) => r.status === "confirmed" || r.status === "paid").length})</option>
                      <option value="waitlist">Хүлээгдэж буй ({registrations.filter((r) => r.status === "waitlist" || r.status === "pending").length})</option>
                      <option value="cancelled">Цуцлагдсан ({registrations.filter((r) => r.status === "cancelled").length})</option>
                    </FieldSelect>
                  </FilterField>
                }
              >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Гишүүн</TableHead>
                    <TableHead>Ангилал</TableHead>
                    <TableHead>Категори</TableHead>
                    <TableHead>Скуад</TableHead>
                    <TableHead>Төлөв</TableHead>
                    <TableHead>Төлбөр</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrationTable.visible.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>
                        <div className="font-medium leading-tight">{r.member?.name || "—"}</div>
                        <div className="text-[11px] text-muted-foreground font-mono leading-tight">{r.member?.memberCode || ""}</div>
                      </TableCell>
                      <TableCell>{r.division ? `${r.division.abbreviation} (${r.division.name})` : "—"}</TableCell>
                      <TableCell>{r.category || "—"}</TableCell>
                      <TableCell>{r.squadLabel || "—"}</TableCell>
                      <TableCell>{statusBadge(r.status)}</TableCell>
                      <TableCell className="tabular-nums">{r.feePaid ? tugrik(r.feePaid) : "—"}</TableCell>
                      <TableCell>
                        <ActionCell>
                          {r.status === "waitlist" && (
                            <IconActionButton action="approve" onClick={() => updateRegistrationStatus(r.id, "confirmed")} />
                          )}
                          {r.status !== "cancelled" && (
                            <IconActionButton action="cancel" onClick={() => updateRegistrationStatus(r.id, "cancelled")} />
                          )}
                          <IconActionButton
                            action="delete"
                            onClick={() => deleteRegistration(r.id, r.member?.name)}
                          />
                        </ActionCell>
                      </TableCell>
                    </TableRow>
                  ))}
                  {registrationTable.visible.length === 0 && <TableEmpty colSpan={7}>Оролцогч олдсонгүй</TableEmpty>}
                </TableBody>
              </Table>
              </DataTable>
        </TabsContent>
      </Tabs>
    </Shell>
  );
}
