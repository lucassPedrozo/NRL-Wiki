import type { Item } from "@/types/wiki";

/*
 * Itens com texto escrito à mão. O restante vem do catálogo do jogo (src/data/generated/items.ts);
 * a camada de repositório junta os dois pelo `gameId`, e o que está aqui tem prioridade.
 */
export const items: Item[] = [
  {
    gameId: "3007",
    slug: "certificado-de-nivel",
    name: "Certificado de Nível",
    summary: "Fragmento da carta de material Certificado de Nível.",
    category: "fragmento",
    description:
      "No catálogo do jogo, “Certificado de Nível” é uma carta de material, e este item é o fragmento dela. A evolução de 4★+2 para 5★ consome a carta.",
    usedFor: "Formar a carta Certificado de Nível, usada para evoluir cartas de 4★+2 para 5★.",
    updatedAt: "2026-12-05",
  },
  {
    gameId: "35",
    slug: "pedra-lendaria",
    name: "Pedra Lendária",
    summary: "Material da última evolução: 500 levam uma carta de 5★+3 para 6★.",
    category: "consumivel",
    description: "São necessárias 500 Pedras Lendárias para evoluir uma carta de 5★+3 para 6★.",
    usedFor: "Evoluir cartas de 5★+3 para 6★.",
    updatedAt: "2026-11-13",
  },
];
