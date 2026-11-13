import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Stars } from "@/types/wiki";

export const RARITY_TEXT: Record<Stars, string> = {
  1: "text-r1 border-r1",
  2: "text-r2 border-r2",
  3: "text-r3 border-r3",
  4: "text-r4 border-r4",
  5: "text-r5 border-r5",
  6: "text-r6 border-r6",
};

/** Selo de raridade: cor do sistema de raridade + número, para não depender só da cor. */
export function RarityBadge({ stars, plus, className }: { stars: Stars; plus?: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-0.5 rounded-sm border px-1.5 text-xs font-semibold whitespace-nowrap tabular-nums",
        RARITY_TEXT[stars],
        className,
      )}
    >
      <span aria-hidden className="inline-flex items-center gap-0.5">
        {stars}
        <Star className="size-3 fill-current" strokeWidth={0} />
        {plus ? `+${plus}` : null}
      </span>
      <span className="sr-only">
        {stars} estrelas{plus ? ` mais ${plus}` : ""}
      </span>
    </span>
  );
}

/** Fileira de seis estrelas, preenchidas até a raridade. */
export function RarityStars({ stars, className }: { stars: Stars; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 6 }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          strokeWidth={0}
          className={cn("size-3.5 fill-current", index < stars ? RARITY_TEXT[stars] : "text-border-strong")}
        />
      ))}
      <span className="sr-only">{stars} de 6 estrelas</span>
    </span>
  );
}
