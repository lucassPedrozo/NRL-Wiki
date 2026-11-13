import type { Guide } from "@/types/wiki";

export const guides: Guide[] = [
  {
    slug: "melhoria-de-cartas",
    title: "Melhoria de cartas",
    summary: "Progressão de 2★ a 6★: itens de evolução, cópias, reforços +N e nível máximo por estrela.",
    category: "progressao",
    order: 1,
    updatedAt: "2026-11-13",
  },
  {
    slug: "formacao-e-combate",
    title: "Formação e combate",
    summary: "Posições em filas, turnos, jutsus, combos e o papel das bijuus.",
    category: "combate",
    order: 2,
    updatedAt: "2026-11-13",
  },
  {
    slug: "eventos",
    title: "Eventos",
    summary: "Tipos de evento, atividades de clã e como acompanhar o calendário.",
    category: "eventos",
    order: 3,
    updatedAt: "2026-11-13",
  },
  {
    slug: "codigos",
    title: "Códigos de resgate",
    summary: "Códigos verificados e como resgatá-los.",
    category: "eventos",
    order: 4,
    updatedAt: "2026-11-13",
  },
];
