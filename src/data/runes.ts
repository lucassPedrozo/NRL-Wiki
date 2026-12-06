import type { Rune, RuneRules } from "@/types/wiki";

/*
 * Runas do jogo vistas nas capturas. Nível 1 informado pela comunidade; níveis 3 a 8 lidos em
 * capturas da aba "Runas" dos equipamentos (13/11/2026), com o nível reconhecido pelo formato do
 * ícone. Níveis 9 e 10 vêm dos quadros "Status das runas NV9/NV10" (14/11/2026), onde a
 * Durabilidade aparece com o nome "Tenacidade".
 *
 * Os valores do catálogo do jogo (src/data/generated/runes.ts) são juntados pelo
 * `gameAttribute` na camada de repositório. Onde os dois divergem, a wiki mostra os dois e
 * registra o conflito em /a-confirmar/.
 */

export const runeRules: RuneRules = {
  maxLevel: 10,
  baseGoldCost: 20,
  fusionInputs: 4,
  shapes: [null, null, "Gota", "Triângulo", "Quadrado", "Pentágono", "Hexágono", "Octógono", null, null],
};

export type ObservedRune = Pick<Rune, "slug" | "name" | "attribute" | "values" | "updatedAt"> & {
  /** `attributeType` da runa no catálogo do jogo. */
  gameAttribute: string;
};

const _ = null;

export const runes: ObservedRune[] = [
  {
    slug: "penetracao",
    name: "Penetração",
    attribute: "SEP",
    gameAttribute: "Penetracao",
    values: [8, _, _, 70, 142, 286, 575, _, 2300, 4600],
    updatedAt: "2026-11-14",
  },
  {
    slug: "evasao",
    name: "Evasão",
    attribute: "EVA",
    gameAttribute: "Evasao",
    values: [8, _, _, 70, 142, _, _, 1704, 3400, 6000],
    updatedAt: "2026-11-14",
  },
  {
    slug: "armadura",
    name: "Armadura",
    attribute: "ARMOR",
    gameAttribute: "Armor",
    values: [8, _, 34, _, 142, 286, 575, _, 2300, 4600],
    updatedAt: "2026-11-14",
  },
  {
    slug: "precisao",
    name: "Precisão",
    attribute: "PREC",
    gameAttribute: "Precisao",
    values: [8, _, _, 70, 142, _, _, 1704, 3400, 6000],
    updatedAt: "2026-11-14",
  },
  {
    slug: "vida",
    name: "Vida",
    attribute: "Vida",
    gameAttribute: "Hp",
    values: [200, _, 930, 1860, 3910, 8610, 19810, 47550, 118880, 297200],
    updatedAt: "2026-11-14",
  },
  {
    slug: "critico",
    name: "Crítico",
    attribute: "CRÍ",
    gameAttribute: "Critico",
    values: [10, _, _, 90, 180, 362, 726, _, 2910, 5820],
    updatedAt: "2026-11-14",
  },
  {
    slug: "durabilidade",
    name: "Durabilidade",
    attribute: "RES",
    gameAttribute: "Tenacidade",
    values: [10, _, _, 90, 180, 362, 726, 1455, 2910, 5820],
    updatedAt: "2026-11-14",
  },
];
