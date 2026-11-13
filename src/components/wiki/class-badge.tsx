import { slugify } from "@/lib/slugify";
import { cn } from "@/lib/utils";
import type { CardClass } from "@/types/wiki";
import { SectionIcon } from "./section-icon";

/** Classe da carta com o ícone correspondente (Ataque, Defesa, Cura, Equilíbrio, Híbrido). */
export function ClassBadge({ value, className }: { value: CardClass; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap", className)}>
      <SectionIcon name={`classe-${slugify(value)}`} className="size-3.5 text-muted-foreground" />
      {value}
    </span>
  );
}
