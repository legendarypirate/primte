import { DISCIPLINE_META, disciplinesFromNames } from "@/lib/match-type-discipline";
import { cn } from "@/lib/utils";

export function MatchTypeDisciplineIcons({
  names,
  size = 36,
  className,
}: {
  names: string[];
  size?: number;
  className?: string;
}) {
  const ids = disciplinesFromNames(names);
  if (!ids.length) return <span className="text-muted-foreground">—</span>;

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {ids.map((id) => {
        const meta = DISCIPLINE_META[id];
        return (
          <span
            key={id}
            title={meta.label}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-muted/40 p-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={meta.src}
              alt={meta.label}
              width={size}
              height={size}
              className="object-contain opacity-90 dark:brightness-0 dark:invert"
            />
          </span>
        );
      })}
    </div>
  );
}