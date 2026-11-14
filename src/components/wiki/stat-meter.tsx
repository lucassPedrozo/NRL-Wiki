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
 * Ela cresce ao aparecer e desliza quando o valor muda (troca de estrela, bônus).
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
      <span
        className={cn(
          "tabular-nums",
          size === "lg" ? "font-display text-3xl leading-none font-semibold" : "font-medium",
        )}
      >
        {formatNumber(value)}
      </span>
      <span
        aria-hidden
        className={cn("w-full overflow-hidden rounded-full bg-muted", size === "lg" ? "mt-1 h-2" : "h-1")}
      >
        <span
          className={cn(
            "block h-full origin-left animate-bar rounded-full transition-[width] duration-500 ease-(--ease-out)",
            BAR[stat] ?? "bg-foreground",
          )}
          style={{ width: `${ratio * 100}%` }}
        />
      </span>
    </span>
  );
}
