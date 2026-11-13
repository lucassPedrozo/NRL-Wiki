import type { ItemCategory, JutsuKind, StatKey, Stats } from "@/types/wiki";

export const STAT_LABELS: Record<StatKey, string> = {
  vida: "HP",
  ataque: "Ataque",
  defesa: "Defesa",
  velocidade: "Velocidade",
};

export const STAT_KEYS = Object.keys(STAT_LABELS) as StatKey[];

export const JUTSU_KIND_LABELS: Record<JutsuKind, string> = {
  comum: "Habilidade comum",
  ativa: "Habilidade ativa",
  passiva: "Passiva",
  combo: "Combo",
};

export const ITEM_CATEGORY_LABELS: Record<ItemCategory, string> = {
  material: "Material",
  moeda: "Moeda",
  consumivel: "Consumível",
};

const numberFormat = new Intl.NumberFormat("pt-BR");
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatNumber(value: number) {
  return numberFormat.format(value);
}

export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`)).replace(".", "");
}

/** "Vida +420 · Defesa +35" */
export function formatStatBonus(bonus: Partial<Stats>) {
  return STAT_KEYS.filter((key) => bonus[key] !== undefined)
    .map((key) => `${STAT_LABELS[key]} +${formatNumber(bonus[key] ?? 0)}`)
    .join(" · ");
}
