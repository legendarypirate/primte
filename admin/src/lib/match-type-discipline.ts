export type DisciplineId = "handgun" | "rifle" | "pcc";

export function disciplineFromMatchTypeName(name: string): DisciplineId | null {
  const n = name.toLowerCase();
  if (n.includes("pcc") || n.includes("carbine")) return "pcc";
  if (n.includes("rifle")) return "rifle";
  if (n.includes("handgun") || n.includes("pistol") || n.includes("hand ")) return "handgun";
  return null;
}

const DISCIPLINE_ORDER: DisciplineId[] = ["handgun", "rifle", "pcc"];

export function disciplinesFromNames(names: string[]): DisciplineId[] {
  const seen = new Set<DisciplineId>();
  for (const name of names) {
    const id = disciplineFromMatchTypeName(name);
    if (id) seen.add(id);
  }
  return DISCIPLINE_ORDER.filter((id) => seen.has(id));
}

export const DISCIPLINE_META: Record<DisciplineId, { src: string; label: string }> = {
  handgun: { src: "/images/action_air_handgun_silhouette.png", label: "Action Air Handgun" },
  rifle: { src: "/images/action_air_rifle_silhouette.png", label: "Action Air Rifle" },
  pcc: { src: "/images/action_air_pcc_silhouette.png", label: "Action Air PCC" },
};