/**
 * Camada de repositório: único ponto de acesso aos dados da wiki.
 *
 * Hoje lê os arquivos mock de src/data. Para trocar por um banco, reimplemente estas
 * funções mantendo as assinaturas (todas já são assíncronas). Nenhuma página importa
 * src/data diretamente; a regra de lint `no-restricted-imports` garante isso.
 */
import { bijuus } from "@/data/bijuus";
import { cards as baseCards } from "@/data/cards";
import { atlasCards } from "@/data/cards-atlas";
import { equipment, equipmentSets } from "@/data/equipment";
import { guides } from "@/data/guides";
import { items } from "@/data/items";
import { progression } from "@/data/progression";
import { runeRules, runes } from "@/data/runes";
import { updates } from "@/data/updates";
import { GLOSSARY } from "@/lib/glossary";
import type {
  Bijuu,
  Card,
  CardFilters,
  Equipment,
  EquipmentSet,
  Gap,
  Guide,
  Item,
  Rune,
  RuneRules,
  SearchEntry,
  Update,
  UpgradeStep,
} from "@/types/wiki";

const cards = [...baseCards, ...atlasCards];

const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, "pt-BR");

function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/* Cartas ------------------------------------------------------------------ */

export async function getCards(filters: CardFilters = {}): Promise<Card[]> {
  const query = filters.query ? normalize(filters.query) : "";
  return cards
    .filter((card) => !filters.stars?.length || filters.stars.includes(card.stars))
    .filter((card) => !query || normalize(`${card.name} ${card.summary}`).includes(query))
    .sort((a, b) => b.stars - a.stars || byName(a, b));
}

export async function getCardBySlug(slug: string): Promise<Card | undefined> {
  return cards.find((card) => card.slug === slug);
}

export async function getCardsUsingEquipment(slug: string): Promise<Card[]> {
  return cards.filter((card) => card.recommendedEquipment.includes(slug)).sort(byName);
}

/* Equipamentos e sets ----------------------------------------------------- */

export async function getEquipment(): Promise<Equipment[]> {
  return [...equipment].sort((a, b) => b.stars - a.stars || a.slot - b.slot || byName(a, b));
}

export async function getEquipmentBySlug(slug: string): Promise<Equipment | undefined> {
  return equipment.find((piece) => piece.slug === slug);
}

export async function getEquipmentBySlugs(slugs: string[]): Promise<Equipment[]> {
  return slugs.flatMap((slug) => equipment.find((piece) => piece.slug === slug) ?? []);
}

export async function getEquipmentSets(): Promise<EquipmentSet[]> {
  return [...equipmentSets].sort((a, b) => a.stars - b.stars);
}

export async function getEquipmentSetBySlug(slug: string): Promise<EquipmentSet | undefined> {
  return equipmentSets.find((set) => set.slug === slug);
}

/* Bijuus, runas e itens --------------------------------------------------- */

export async function getBijuus(): Promise<Bijuu[]> {
  return [...bijuus].sort(byName);
}

export async function getBijuuBySlug(slug: string): Promise<Bijuu | undefined> {
  return bijuus.find((bijuu) => bijuu.slug === slug);
}

/** Runas na ordem em que aparecem no jogo. */
export async function getRunes(): Promise<Rune[]> {
  return runes;
}

export async function getRuneRules(): Promise<RuneRules> {
  return runeRules;
}

export interface RuneCostStep {
  level: number;
  /** Runas do nível anterior consumidas na fusão (nível 1 é comprado). */
  fromPrevious?: number;
  /** Total de runas nível 1 necessárias para chegar a este nível. */
  baseRunes: number;
  /** Ouro total, considerando o preço das runas nível 1. */
  gold: number;
}

/** Quantas runas nível 1 e quanto ouro custa cada nível, até o nível máximo. */
export async function getRuneCostTable(): Promise<RuneCostStep[]> {
  const { maxLevel, baseGoldCost, fusionInputs } = runeRules;
  return Array.from({ length: maxLevel }, (_, index) => {
    const baseRunes = fusionInputs ** index;
    return {
      level: index + 1,
      fromPrevious: index === 0 ? undefined : fusionInputs,
      baseRunes,
      gold: baseRunes * baseGoldCost,
    };
  });
}

export async function getRuneBySlug(slug: string): Promise<Rune | undefined> {
  return runes.find((rune) => rune.slug === slug);
}

export async function getItems(): Promise<Item[]> {
  return [...items].sort((a, b) => a.category.localeCompare(b.category) || byName(a, b));
}

export async function getItemBySlug(slug: string): Promise<Item | undefined> {
  return items.find((item) => item.slug === slug);
}

/* Progressão -------------------------------------------------------------- */

/** Passos de melhoria de estrela, iguais para todas as cartas. */
export async function getProgression(): Promise<UpgradeStep[]> {
  return progression;
}

/** Passos que uma carta percorre da estrela inicial até a máxima. */
export async function getCardProgression(card: Card): Promise<UpgradeStep[]> {
  return progression.filter((step) => step.from.stars >= card.stars && step.to.stars <= card.maxStars);
}

/* Guias e atualizações ---------------------------------------------------- */

export async function getGuides(): Promise<Guide[]> {
  return [...guides].sort((a, b) => a.order - b.order);
}

export async function getGuideBySlug(slug: string): Promise<Guide | undefined> {
  return guides.find((guide) => guide.slug === slug);
}

export async function getUpdates(limit?: number): Promise<Update[]> {
  const sorted = [...updates].sort((a, b) => b.date.localeCompare(a.date));
  return limit ? sorted.slice(0, limit) : sorted;
}

/* Lacunas ----------------------------------------------------------------- */

/** Monta a lista de regras não confirmadas a partir dos campos vazios nos dados. */
export async function getGaps(): Promise<Gap[]> {
  const cardLink = (card: Card) => ({ name: card.name, href: `/cartas/${card.slug}/` });
  const missingQuantity = progression.some((step) =>
    step.costs.some((cost) => cost.kind === "item" && cost.quantity === undefined),
  );

  const gaps: Gap[] = [
    {
      topic: "Detalhes da melhoria de cartas",
      description:
        "A sequência de evolução de 2★ a 6★ e os custos em cartas estão confirmados. Ainda falta confirmar quantos Itens de evolução e Certificados de Nível cada passo consome, qual estrela precisam ter as cópias usadas em 4★, e quanto de status cada passo concede.",
      affects: missingQuantity
        ? [
            { name: "Guia de melhoria de cartas", href: "/guias/melhoria-de-cartas/" },
            { name: "Certificado de Nível", href: "/itens/certificado-de-nivel/" },
          ]
        : [],
    },
    {
      topic: "Valor numérico dos bônus de set",
      description:
        "Equipar 3 peças da mesma raridade, a partir de 5★, concede um bônus adicional. O valor desse bônus em cada raridade não foi confirmado.",
      affects: equipmentSets
        .filter((set) => !set.bonus)
        .map((set) => ({ name: set.name, href: `/equipamentos/sets/${set.slug}/` })),
    },
    {
      topic: "Elementos das cartas",
      description:
        "As classes (Ataque, Defesa, Cura, Equilíbrio e Híbrido) estão confirmadas. Não está confirmado se as cartas também têm elemento.",
      affects: cards.filter((card) => !card.element).map(cardLink),
    },
    {
      topic: "Valor sem rótulo na ficha da carta",
      description:
        "A ficha de cada carta mostra um quinto valor com ícone de ninja e sem rótulo. Nas cartas registradas ele vale 1, 3, 7, 18 e 30 de 2★ a 6★, igual para todas. O que ele representa ainda não foi confirmado.",
      affects: cards
        .filter((card) => card.levels.some((level) => level.unlabeled !== undefined))
        .map(cardLink),
    },
    {
      topic: "Número de posições na formação",
      description:
        "A formação é organizada em filas, mas a quantidade de posições e de cartas por fila ainda não foi confirmada.",
      affects: [{ name: "Guia de formação e combate", href: "/guias/formacao-e-combate/" }],
    },
    {
      topic: "Medidor de fúria das bijuus",
      description: "Não está confirmado quanto o medidor de fúria precisa acumular nem o que o enche.",
      affects: bijuus
        .filter((bijuu) => bijuu.furyMax === undefined)
        .map((bijuu) => ({ name: bijuu.name, href: `/bijuus/${bijuu.slug}/` })),
    },
    {
      topic: "Valores das runas por nível",
      description:
        "Os níveis 1 e 3 a 8 já foram vistos no jogo, mas não em todas as runas; faltam o nível 2, os níveis 9 e 10 e alguns níveis de cada runa. Também falta confirmar se a fusão cobra ouro além do preço das runas nível 1.",
      affects: runes
        .filter((rune) => rune.values.length < 10 || rune.values.some((value) => value === null))
        .map((rune) => ({ name: rune.name, href: `/runas/${rune.slug}/` })),
    },
    {
      topic: "Moedas e taxas de obtenção",
      description: "As fontes de cada item e moeda e as taxas de obtenção não foram confirmadas.",
      affects: items
        .filter((item) => !item.source || !item.dropRate)
        .map((item) => ({ name: item.name, href: `/itens/${item.slug}/` })),
    },
    {
      topic: "Nomes oficiais e valores de status",
      description:
        "As cartas já usam nomes e status do jogo. Equipamentos, bijuus, runas e itens ainda têm nomes descritivos e valores provisórios, marcados com o selo “Valores provisórios”.",
      affects: [
        { name: "Equipamentos", href: "/equipamentos/" },
        { name: "Bijuus", href: "/bijuus/" },
        { name: "Runas", href: "/runas/" },
        { name: "Itens", href: "/itens/" },
      ],
    },
  ];

  return gaps.filter((gap) => gap.affects.length > 0);
}

/* Busca ------------------------------------------------------------------- */

const starLabel = (stars: number) => `${stars}★`;

/** Entradas do índice de busca, gravado em public/search-index.json no build. */
export async function getSearchEntries(): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [
    ...cards.map((card) => ({
      kind: "carta" as const,
      title: card.name,
      href: `/cartas/${card.slug}/`,
      detail: `Carta · ${card.class}`,
      keywords: [card.summary, card.obtainedFrom ?? "", ...card.jutsus.map((jutsu) => jutsu.name)].join(" "),
    })),
    ...equipment.map((piece) => ({
      kind: "equipamento" as const,
      title: piece.name,
      href: `/equipamentos/${piece.slug}/`,
      detail: `Equipamento ${starLabel(piece.stars)}, slot ${piece.slot}`,
      keywords: piece.summary,
    })),
    ...equipmentSets.map((set) => ({
      kind: "set" as const,
      title: set.name,
      href: `/equipamentos/sets/${set.slug}/`,
      detail: `Set ${starLabel(set.stars)}`,
      keywords: set.summary,
    })),
    ...bijuus.map((bijuu) => ({
      kind: "bijuu" as const,
      title: bijuu.name,
      href: `/bijuus/${bijuu.slug}/`,
      detail: "Bijuu",
      keywords: `${bijuu.summary} ${bijuu.furyAttack.name}`,
    })),
    ...runes.map((rune) => ({
      kind: "runa" as const,
      title: rune.name,
      href: `/runas/${rune.slug}/`,
      detail: "Runa",
      keywords: rune.summary,
    })),
    ...items.map((item) => ({
      kind: "item" as const,
      title: item.name,
      href: `/itens/${item.slug}/`,
      detail: "Item",
      keywords: item.summary,
    })),
    ...guides.map((guide) => ({
      kind: "guia" as const,
      title: guide.title,
      href: `/guias/${guide.slug}/`,
      detail: "Guia",
      keywords: guide.summary,
    })),
    ...Object.values(GLOSSARY).flatMap((group) =>
      Object.entries(group.terms).map(([key, term]) => ({
        kind: "termo" as const,
        title: term.term,
        href: `/glossario/#${key}`,
        detail: "Glossário",
        keywords: term.short,
      })),
    ),
  ];
  return entries;
}
