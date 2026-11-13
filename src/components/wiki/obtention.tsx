import type { Card } from "@/types/wiki";
import { Pending } from "./pending";

export const UNOBTAINABLE_LABEL = "Indisponível no momento";

/** Texto de obtenção da carta: o caminho do jogo, "indisponível" ou "a confirmar". */
export function Obtention({ card }: { card: Pick<Card, "obtainedFrom" | "unobtainable"> }) {
  if (card.obtainedFrom) return <>{card.obtainedFrom}</>;
  if (card.unobtainable) return <span className="text-muted-foreground">{UNOBTAINABLE_LABEL}</span>;
  return <Pending />;
}
