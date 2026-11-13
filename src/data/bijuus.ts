import type { Bijuu } from "@/types/wiki";

// Nomes e valores provisórios (mock). Campos ausentes aparecem como "a confirmar".
export const bijuus: Bijuu[] = [
  {
    slug: "fera-das-mares",
    name: "Fera das Marés",
    summary: "Invocação de suporte que reforça a vida da equipe no início da batalha.",
    teamBonus: { vida: 1500 },
    furyAttack: {
      name: "Onda de Ressaca",
      kind: "ativa",
      description: "Atinge todos os inimigos e reduz a velocidade deles por um turno.",
    },
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "fera-do-vapor",
    name: "Fera do Vapor",
    summary: "Invocação ofensiva que aumenta o ataque da equipe no início da batalha.",
    teamBonus: { ataque: 180 },
    furyAttack: {
      name: "Jato Escaldante",
      kind: "ativa",
      description: "Causa dano alto à fila da frente inimiga.",
    },
    mock: true,
    updatedAt: "2026-11-13",
  },
  {
    slug: "fera-de-cinzas",
    name: "Fera de Cinzas",
    summary: "Invocação equilibrada com bônus de defesa e velocidade para a equipe.",
    teamBonus: { defesa: 120, velocidade: 8 },
    furyAttack: {
      name: "Nuvem de Brasas",
      kind: "ativa",
      description: "Ataca a fila de trás e aplica dano contínuo por dois turnos.",
    },
    mock: true,
    updatedAt: "2026-11-13",
  },
];
