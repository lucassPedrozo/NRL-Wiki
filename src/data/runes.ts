import type { Rune, RuneRules } from "@/types/wiki";

/*
 * Runas do jogo. Nível 1 informado pela comunidade; níveis 3 a 8 lidos em capturas da aba
 * "Runas" dos equipamentos (13/11/2026). O nível de cada runa nas capturas é reconhecido pelo
 * formato do ícone, e a Vida confirma a correspondência (níveis 5 a 8 já validados no jogo).
 * Níveis 9 e 10 de todas as runas vêm dos quadros "Status das runas NV9/NV10" (14/11/2026),
 * onde a Durabilidade aparece com o nome "Tenacidade".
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

/*
 * Grupos de runas que mostraram exatamente os mesmos valores em todos os níveis vistos.
 * Um nível visto em uma runa do grupo serve de aproximação para as outras.
 *
 * Penetração/Armadura e Evasão/Precisão coincidem nos níveis 1, 4 e 5, mas se separam nos
 * níveis 9 e 10. Nos níveis que Evasão/Precisão ainda não têm registro (3, 6 e 7), a
 * aproximação usa o valor de Penetração/Armadura.
 */
const PEN_ARM: Known = [8, null, 34, 70, 142, 286, 575, null, 2300, 4600];
const EVA_PREC_SEEN: Known = [8, null, null, 70, 142, null, null, 1704, 3400, 6000];
const EVA_PREC: Known = EVA_PREC_SEEN.map(
  (value, index) => value ?? (index < 7 ? PEN_ARM[index] : null) ?? null,
);
const CRI_RES: Known = [10, null, null, 90, 180, 362, 726, 1455, 2910, 5820];
const VIDA: Known = [200, null, 930, 1860, 3910, 8610, 19810, 47550, 118880, 297200];

const noExtension = () => {
  throw new Error("Série de runa sem o nível 10.");
};
const penArm = fillGaps(PEN_ARM, Math.round, noExtension);
const evaPrec = fillGaps(EVA_PREC, Math.round, noExtension);
const criRes = fillGaps(CRI_RES, Math.round, noExtension);
const vida = fillGaps(VIDA, (v) => Math.ceil(v / 10 - 1e-9) * 10, noExtension);

const PEN_ARM_NOTE =
  "Penetração e Armadura mostraram os mesmos valores em todos os níveis vistos (8, 34, 70, 142, 286, 575, 2.300 e 4.600). Os níveis desta runa sem registro próprio usam o valor visto na outra runa do par. O nível 2 foi interpolado entre os níveis 1 e 3, e o nível 8 entre os níveis 7 e 9.";
const EVA_PREC_NOTE =
  "Evasão e Precisão mostraram os mesmos valores em todos os níveis vistos (8, 70, 142, 1.704, 3.400 e 6.000). Nos níveis 1, 4 e 5 elas coincidem com Penetração e Armadura, então os níveis 3, 6 e 7, ainda sem registro, usam os valores dessas runas. O nível 2 foi interpolado entre os níveis 1 e 3.";
const CRI_RES_NOTE =
  "Crítico e Durabilidade mostraram os mesmos valores em todos os níveis vistos (10, 90, 180, 362, 726, 1.455, 2.910 e 5.820). Os níveis desta runa sem registro próprio usam o valor visto na outra runa do par. Os níveis 2 e 3 foram interpolados entre os níveis 1 e 4.";
const VIDA_NOTE =
  "Do nível 3 em diante, cada nível da Vida é o anterior multiplicado por 2,0; 2,1; 2,2; 2,3; 2,4; 2,5 e 2,5, com arredondamento para cima na dezena. O nível 2 foi interpolado entre os níveis 1 e 3.";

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
    updatedAt: "2026-11-14",
  };
}

const NV9_10 = (nv9: number, nv10: number): Known => [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  nv9,
  nv10,
];
const merge = (...series: Known[]): Known =>
  Array.from(
    { length: runeRules.maxLevel },
    (_, index) => series.find((known) => known[index] != null)?.[index] ?? null,
  );

export const runes: Rune[] = [
  rune(
    "penetracao",
    "Penetração",
    "SEP",
    merge([8, null, null, 70, 142, 286, 575], NV9_10(2300, 4600)),
    penArm,
    PEN_ARM_NOTE,
  ),
  rune("evasao", "Evasão", "EVA", EVA_PREC_SEEN, evaPrec, EVA_PREC_NOTE),
  rune(
    "armadura",
    "Armadura",
    "ARMOR",
    merge([8, null, 34, null, 142, 286, 575], NV9_10(2300, 4600)),
    penArm,
    PEN_ARM_NOTE,
  ),
  rune("precisao", "Precisão", "PREC", EVA_PREC_SEEN, evaPrec, EVA_PREC_NOTE),
  rune("vida", "Vida", "Vida", VIDA, vida, VIDA_NOTE),
  rune(
    "critico",
    "Crítico",
    "CRÍ",
    merge([10, null, null, 90, 180, 362, 726], NV9_10(2910, 5820)),
    criRes,
    CRI_RES_NOTE,
  ),
  rune(
    "durabilidade",
    "Durabilidade",
    "RES",
    merge([10, null, null, 90, 180, 362, 726, 1455], NV9_10(2910, 5820)),
    criRes,
    CRI_RES_NOTE,
  ),
];
