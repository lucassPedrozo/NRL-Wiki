import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { StatKey } from "@/types/wiki";

const BAR: Partial<Record<StatKey, string>> = {
  ataque: "bg-stat-attack",
  vida: "bg-stat-hp",
};

/**
 * Valor numérico com uma barra fina proporcional ao maior valor da comparação.
 * A barra só apoia a leitura: o número continua sendo a informação principal.
 */
export function StatMeter({
  stat,
  value,
  max,
  size = "sm",
  className,
}: {
  stat: StatKey;
  value: number;
  max: number;
  size?: "sm" | "lg";
  className?: string;
}) {
  const ratio = max > 0 ? Math.max(0.04, Math.min(1, value / max)) : 0;
  return (
    <span className={cn("inline-flex w-full min-w-24 flex-col items-end gap-1", className)}>
      <span className={cn("tabular-nums", size === "lg" ? "text-2xl font-semibold" : "font-medium")}>
        {formatNumber(value)}
      </span>
      <span
        aria-hidden
        className={cn("w-full overflow-hidden rounded-full bg-muted", size === "lg" ? "h-1.5" : "h-1")}
      >
        <span
          className={cn("block h-full rounded-full", BAR[stat] ?? "bg-foreground")}
          style={{ width: `${ratio * 100}%` }}
        />
      </span>
    </span>
  );
}
