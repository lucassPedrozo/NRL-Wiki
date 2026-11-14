import type { Item } from "@/types/wiki";

// Só itens vistos no jogo. Os demais entram quando forem mapeados; nada de nomes inventados.
export const items: Item[] = [
  {
    slug: "certificado-de-nivel",
    name: "Certificado de Nível",
    summary: "Item que leva uma carta de 4★+2 para 5★.",
    category: "material",
    description:
      "Consumido na evolução de 4★+2 para 5★. A quantidade exigida por evolução ainda não foi confirmada.",
    usedFor: "Evoluir cartas de 4★+2 para 5★.",
    updatedAt: "2026-11-13",
  },
  {
    slug: "pedra-lendaria",
    name: "Pedra Lendária",
    summary: "Material da última evolução: 500 levam uma carta de 5★+3 para 6★.",
    category: "material",
    description: "São necessárias 500 Pedras Lendárias para evoluir uma carta de 5★+3 para 6★.",
    usedFor: "Evoluir cartas de 5★+3 para 6★.",
    updatedAt: "2026-11-13",
  },
];
