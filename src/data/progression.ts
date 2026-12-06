import type { UpgradeStep } from "@/types/wiki";

/**
 * Progressão de estrelas das cartas, igual para todas (informada pela comunidade em 13/11/2026).
 * Cópias da "carta igual" são cópias do mesmo personagem. Quantidades ausentes estão a confirmar.
 * O Certificado de Nível é uma carta de material no catálogo do jogo (não um item).
 */
export const progression: UpgradeStep[] = [
  {
    from: { stars: 2 },
    to: { stars: 3 },
    costs: [{ kind: "item", name: "Item de evolução" }],
  },
  {
    from: { stars: 3 },
    to: { stars: 4 },
    costs: [{ kind: "item", name: "Item de evolução" }],
  },
  {
    from: { stars: 4 },
    to: { stars: 4, plus: 1 },
    costs: [{ kind: "carta", quantity: 1 }],
  },
  {
    from: { stars: 4, plus: 1 },
    to: { stars: 4, plus: 2 },
    costs: [{ kind: "carta", quantity: 2 }],
  },
  {
    from: { stars: 4, plus: 2 },
    to: { stars: 5 },
    costs: [{ kind: "material", name: "Certificado de Nível", cardSlug: "certificado-de-nivel" }],
  },
  {
    from: { stars: 5 },
    to: { stars: 5, plus: 1 },
    costs: [{ kind: "carta", quantity: 1, rank: { stars: 5 } }],
  },
  {
    from: { stars: 5, plus: 1 },
    to: { stars: 5, plus: 2 },
    costs: [{ kind: "carta", quantity: 2, rank: { stars: 5 } }],
  },
  {
    from: { stars: 5, plus: 2 },
    to: { stars: 5, plus: 3 },
    costs: [{ kind: "carta", quantity: 1, rank: { stars: 5, plus: 1 } }],
  },
  {
    from: { stars: 5, plus: 3 },
    to: { stars: 6 },
    costs: [{ kind: "item", name: "Pedra Lendária", itemSlug: "pedra-lendaria", quantity: 500 }],
  },
];
