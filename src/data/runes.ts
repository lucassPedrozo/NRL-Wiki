import type { Rune, RuneRules } from "@/types/wiki";

/*
 * Runas do jogo. Nível 1 informado pela comunidade; níveis 3 a 8 lidos em capturas da aba
 * "Runas" dos equipamentos (13/11/2026). O nível de cada runa nas capturas é reconhecido pelo
 * formato do ícone, e a Vida confirma a correspondência (níveis 5 a 8 já validados no jogo).
 */

export const runeRules: RuneRules = {
  maxLevel: 10,
  baseGoldCost: 20,
  fusionInputs: 4,
  shapes: [null, null, "Gota", "Triângulo", "Quadrado", "Pentágono", "Hexágono", "Octógono", null, null],
};

type Known = (number | null)[];

/**
 * Completa uma série com aproximações: entre dois níveis conhecidos, crescimento geométrico
 * constante; depois do último nível conhecido, `extend` calcula o seguinte.
 */
function fillGaps(
  known: Known,
  round: (value: number) => number,
  extend: (prev: number, index: number) => number,
) {
  const series: number[] = [];
  for (let index = 0; index < runeRules.maxLevel; index++) {
    const value = known[index];
    if (value !== null && value !== undefined) {
      series.push(value);
      continue;
    }
    const before = index - 1;
    const after = known.findIndex((v, i) => i > index && v !== null && v !== undefined);
    if (after === -1) {
      series.push(round(extend(series[before]!, index)));
      continue;
    }
    const start = known.findLastIndex((v, i) => i < index && v !== null && v !== undefined);
    const ratio = (known[after]! / known[start]!) ** (1 / (after - start));
    series.push(round(known[start]! * ratio ** (index - start)));
  }
  return series;
}

/** Repete o crescimento do último par de níveis conhecidos. */
const lastRatio = (known: Known) => {
  const filled = known.filter((v): v is number => v !== null);
  return filled.at(-1)! / filled.at(-2)!;
};

/*
 * Grupos de runas que mostraram exatamente os mesmos valores em todos os níveis vistos.
 * Um nível visto em uma runa do grupo serve de aproximação para as outras.
 */
const GROUP_8: Known = [8, null, 34, 70, 142, 286, 575, 1704];
const GROUP_10: Known = [10, null, null, 90, 180, 362, 726, 1455];
const VIDA: Known = [200, null, 930, 1860, 3910, 8610, 19810, 47550];

const group8 = fillGaps(GROUP_8, Math.round, (prev) => prev * lastRatio(GROUP_8));
const group10 = fillGaps(GROUP_10, Math.round, (prev) => prev * lastRatio(GROUP_10));
/*
 * Na Vida, do nível 3 em diante cada nível é o anterior × 2,0; 2,1; 2,2; 2,3; 2,4,
 * arredondado para cima na dezena. Isso reproduz os 6 valores conhecidos sem erro.
 */
const vidaRatio = (index: number) => 2 + 0.1 * (index - 3);
const vida = fillGaps(
  VIDA,
  (v) => Math.ceil(v / 10 - 1e-9) * 10,
  (prev, index) => prev * vidaRatio(index),
);

const GROUP_8_NOTE =
  "Penetração, Evasão, Armadura e Precisão mostraram os mesmos valores em todos os níveis vistos (8, 34, 70, 142, 286, 575 e 1.704). Os níveis desta runa sem registro próprio usam o valor visto em outra runa do grupo. O nível 2 foi interpolado entre os níveis 1 e 3; os níveis 9 e 10 repetem o salto do nível 7 para o 8 (×2,96), que foi bem maior que os anteriores (×2,0), e são os menos confiáveis.";
const GROUP_10_NOTE =
  "Crítico e Durabilidade mostraram os mesmos valores em todos os níveis vistos (10, 90, 180, 362, 726 e 1.455). Os níveis desta runa sem registro próprio usam o valor visto na outra runa do grupo. Os níveis 2 e 3 foram interpolados entre os níveis 1 e 4; os níveis 9 e 10 repetem o crescimento de cerca de ×2,0 por nível.";
const VIDA_NOTE =
  "Do nível 3 em diante, cada nível da Vida é o anterior multiplicado por 2,0; 2,1; 2,2; 2,3 e 2,4, com arredondamento para cima na dezena. A regra reproduz todos os valores conhecidos sem erro; os níveis 9 e 10 seguem a mesma regra (×2,5 e ×2,6). O nível 2 foi interpolado entre os níveis 1 e 3.";

function rune(
  slug: string,
  name: string,
  attribute: string,
  values: Known,
  estimates: number[],
  estimateNote: string,
): Rune {
  return {
    slug,
    name,
    attribute,
    summary:
      attribute === name
        ? `Aumenta ${name} da carta.`
        : `Aumenta ${name} da carta. No jogo, o bônus aparece como “${attribute}”.`,
    values: Array.from({ length: runeRules.maxLevel }, (_, index) => values[index] ?? null),
    estimates,
    estimateNote,
    mock: false,
    updatedAt: "2026-11-13",
  };
}

export const runes: Rune[] = [
  rune("penetracao", "Penetração", "SEP", [8, null, null, 70, 142, 286, 575], group8, GROUP_8_NOTE),
  rune("evasao", "Evasão", "EVA", [8, null, null, 70, 142, null, null, 1704], group8, GROUP_8_NOTE),
  rune("armadura", "Armadura", "ARMOR", [8, null, 34, null, 142, 286, 575], group8, GROUP_8_NOTE),
  rune("precisao", "Precisão", "PREC", [8, null, null, 70, 142, null, null, 1704], group8, GROUP_8_NOTE),
  rune("vida", "Vida", "Vida", VIDA, vida, VIDA_NOTE),
  rune("critico", "Crítico", "CRÍ", [10, null, null, 90, 180, 362, 726], group10, GROUP_10_NOTE),
  rune("durabilidade", "Durabilidade", "RES", GROUP_10, group10, GROUP_10_NOTE),
];
