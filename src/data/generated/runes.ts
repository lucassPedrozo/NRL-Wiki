// Gerado por scripts/import-extracao.ts a partir de extracao/wiki_data. Não edite à mão:
// rode `npx tsx scripts/import-extracao.ts` de novo.
import type { CatalogRune } from "@/types/catalog";

export const catalogRunes: CatalogRune[] = [
  {
    gameAttribute: "Armor",
    name: "Armadura",
    values: [8, 17, 35, 74, 156, 327, 686, 1441, 3026, 6354],
    description: "Usado para aumentar a armadura, diminuindo o dano recebido.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Critico",
    name: "Crítico",
    values: [10, 22, 44, 93, 194, 408, 858, 1801, 3782, 7943],
    description: "Aumenta a chance de causar um golpe crítico.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Tenacidade",
    name: "Durabilidade",
    values: [10, 22, 44, 93, 194, 408, 858, 1801, 3782, 7943],
    description: "Diminui a chance de causar um golpe crítico.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Evasao",
    name: "Evasão",
    values: [8, 17, 35, 74, 156, 426, 895, 1879, 3945, 8285],
    description: "Quanto maior a evasão, maior a probabilidade de esquivar de golpes.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Hp",
    name: "Vida",
    values: [200, 440, 930, 1860, 3910, 8610, 19810, 47550, 118880, 297200],
    description: "Aumentar os pontos de vida do personagem.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Precisao",
    name: "Precisão",
    values: [8, 17, 35, 74, 156, 426, 895, 1879, 3945, 8285],
    description: "Aumenta a chance de acerto em ataques contra o inimigo.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
  {
    gameAttribute: "Penetracao",
    name: "Penetração",
    values: [8, 17, 35, 74, 156, 327, 686, 1441, 3026, 6354],
    description: "Usado para reduzir a armadura do alvo, aumentando o dano recebido.",
    source: "Níveis 1 a 7: Síntese de Runas e Lojas de Eventos. Níveis 8 a 10: Síntese de Runas",
  },
];
