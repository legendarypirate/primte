import { DISCIPLINE_META, disciplinesFromNames, type DisciplineId } from "@/lib/match-type-discipline";
import { cn } from "@/lib/utils";

const CHIP: Record<DisciplineId, string> = {
  handgun: "from-[#2a2418] to-[#14120e]",
  rifle: "from-[#252a1e] to-[#12140f]",
  pcc: "from-[#2a2218] to-[#14100e]",
};

const SILHOUETTE =
  "brightness(0) saturate(100%) invert(77%) sepia(58%) saturate(520%) hue-rotate(358deg) brightness(98%) contrast(95%)";

export function MatchTypeDisciplineIcons({
  names,
  size = 22,
  className,
}: {
  names: string[];
  size?: number;
  className?: string;
}) {
  const ids = disciplinesFromNames(names);
  if (!ids.length) return <span className="text-muted-foreground">—</span>;

  const chip = Math.max(Math.round((size + 12) * 0.8), 32);

  return (
    <div className={cn("flex flex-wrap items-center gap-1", className)}>
      {ids.map((id) => {
        const meta = DISCIPLINE_META[id];
        return (
          <span
            key={id}
            title={meta.label}
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-md bg-gradient-to-b p-1",
              "shadow-[0_1px_3px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.07)]",
              "ring-1 ring-amber-600/35",
              CHIP[id],
            )}
            style={{ width: chip, height: chip }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={meta.src}
              alt={meta.label}
              width={size}
              height={size}
              className="object-contain drop-shadow-sm"
              style={{ width: size, height: size, filter: SILHOUETTE }}
            />
          </span>
        );
      })}
    </div>
  );
}