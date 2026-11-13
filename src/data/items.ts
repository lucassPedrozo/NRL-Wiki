import type { Item } from "@/types/wiki";

// Nomes e valores provisórios (mock). Campos ausentes aparecem como "a confirmar".
export const items: Item[] = [
  {
    slug: "certificado-de-nivel",
    name: "Certificado de Nível",
    summary: "Item que leva uma carta de 4★+2 para 5★.",
    category: "material",
    description:
      "Consumido na evolução de 4★+2 para 5★. A quantidade exigida por evolução ainda não foi confirmada.",
    usedFor: "Evoluir cartas de 4★+2 para 5★.",
    mock: false,
    updatedAt: "2026-11-13",
  },
  {
    slug: "pedra-lendaria",
    name: "Pedra Lendária",
    summary: "Material da última evolução: 500 levam uma carta de 5★+3 para 6★.",
    category: "material",
    description: "São necessárias 500 Pedras Lendárias para evoluir uma carta de 5★+3 para 6★.",
    usedFor: "Evoluir cartas de 5★+3 para 6★.",
    mock: false,
    updatedAt: "2026-11-13",
  },
  {
    slug: "pergaminho-de-experiencia",
    name: "Pergaminho de Experiência",
    summary: "Material que concede experiência a uma carta.",
    category: "material",
    description: "Consumido na tela da carta para subir o nível sem usar outras cartas.",
    usedFor: "Subir o nível de cartas.",
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "fragmento-de-carta",
    name: "Fragmento de Carta",
    summary: "Fragmento que, acumulado, forma uma cópia da carta correspondente.",
    category: "material",
    description:
      "Cada fragmento pertence a uma carta específica. A quantidade necessária por cópia ainda não foi confirmada.",
    usedFor: "Obter cópias de cartas para unificação.",
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "pedra-de-refino",
    name: "Pedra de Refino",
    summary: "Material usado para fortalecer equipamentos.",
    category: "material",
    description: "Aumenta o nível de um equipamento, elevando os status que ele concede.",
    usedFor: "Melhorar equipamentos.",
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "racao-de-soldado",
    name: "Ração de Soldado",
    summary: "Consumível que recupera energia para missões.",
    category: "consumivel",
    description: "Recupera uma quantidade fixa de energia ao ser usada.",
    usedFor: "Continuar jogando missões sem esperar a recarga de energia.",
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "moeda-de-cla",
    name: "Moeda de Clã",
    summary: "Moeda obtida em atividades de clã.",
    category: "moeda",
    description:
      "Trocada na loja do clã. O catálogo da loja e os valores de troca ainda não foram confirmados.",
    usedFor: "Compras na loja do clã.",
    mock: true,
    updatedAt: "2026-11-13",
  },
];
