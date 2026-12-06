import type { EquipmentType, FullStatKey, FullStats, ItemCategory, JutsuKind, StatKey } from "@/types/wiki";

export const STAT_LABELS: Record<StatKey, string> = {
  vida: "HP",
  ataque: "Ataque",
  defesa: "Defesa",
  velocidade: "Velocidade",
};

export const STAT_KEYS = Object.keys(STAT_LABELS) as StatKey[];

/** Rótulos de todos os atributos do catálogo, na ordem em que a wiki os mostra. */
export const FULL_STAT_LABELS: Record<FullStatKey, string> = {
  ...STAT_LABELS,
  armadura: "Armadura",
  penetracao: "Penetração",
  chanceCritico: "Chance de crítico",
  danoCritico: "Dano crítico",
  durabilidade: "Durabilidade",
  evasao: "Evasão",
  precisao: "Precisão",
  cura: "Bônus de cura",
};

export const FULL_STAT_KEYS = Object.keys(FULL_STAT_LABELS) as FullStatKey[];

/** Atributos guardados como fração (0,05) e exibidos em porcentagem (5%). */
const PERCENT_STATS = new Set<FullStatKey>([
  "chanceCritico",
  "danoCritico",
  "durabilidade",
  "evasao",
  "precisao",
]);

const decimalFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 4 });

/** Valor de um atributo como o jogo o mostraria: porcentagem para chances, número para o resto. */
export function formatStat(key: FullStatKey, value: number) {
  if (PERCENT_STATS.has(key)) return `${decimalFormat.format(value * 100)}%`;
  return decimalFormat.format(value);
}

export const EQUIPMENT_TYPE_LABELS: Record<EquipmentType, string> = {
  arma: "Arma",
  armadura: "Armadura",
  bandana: "Bandana",
};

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
  fragmento: "Fragmento",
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

/** "HP +420 · Chance de crítico +10%" */
export function formatStatBonus(bonus: Partial<FullStats>) {
  return FULL_STAT_KEYS.filter((key) => bonus[key] !== undefined)
    .map((key) => `${FULL_STAT_LABELS[key]} +${formatStat(key, bonus[key] ?? 0)}`)
    .join(" · ");
}
