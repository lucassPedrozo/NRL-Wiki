import type { CardSetBonus, Stars } from "@/types/wiki";

/** Estágio do "Adicional do Conjunto": 5★+1, 5★+2, 5★+3 ou 6★. */
export type BonusStage = "5+1" | "5+2" | "5+3" | "6";

export const BONUS_STAGES: { value: BonusStage; label: string; ariaLabel: string }[] = [
  { value: "5+1", label: "5★+1", ariaLabel: "5 estrelas mais 1" },
  { value: "5+2", label: "5★+2", ariaLabel: "5 estrelas mais 2" },
  { value: "5+3", label: "5★+3", ariaLabel: "5 estrelas mais 3" },
  { value: "6", label: "6★", ariaLabel: "6 estrelas" },
];

/**
 * Soma acumulada do "Adicional do Conjunto" até o estágio escolhido: em 5★+2 entram as linhas
 * +1 e +2; em 6★, as quatro linhas. O bônus só vale para status de 5★ ou mais.
 */
export function setBonusTotal(rows: CardSetBonus[], stage: BonusStage, shownStars: Stars) {
  const total = { ataque: 0, vida: 0 };
  if (shownStars < 5) return total;
  const limit = stage === "6" ? Infinity : Number(stage.slice(2));
  for (const row of rows) {
    const applies = row.stars === 5 ? (row.plus ?? 0) <= limit : stage === "6";
    if (!applies) continue;
    total.ataque += row.bonus.ataque ?? 0;
    total.vida += row.bonus.vida ?? 0;
  }
  return total;
}
