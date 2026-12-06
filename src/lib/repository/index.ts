/**
 * Camada de repositório: único ponto de acesso aos dados da wiki.
 *
 * Hoje lê os arquivos de dados de src/data. Para trocar por um banco, reimplemente estas
 * funções mantendo as assinaturas (todas já são assíncronas). Nenhuma página importa
 * src/data diretamente; a regra de lint `no-restricted-imports` garante isso.
 */
import { manualConflicts } from "@/data/conflicts";
import { equipmentSets } from "@/data/equipment";
import { catalogBijuus as bijuus } from "@/data/generated/bijuus";
import { pendingCharacters } from "@/data/generated/characters";
import { catalogEquipment as equipment } from "@/data/generated/equipment";
import { catalogPets as pets, petPromotion } from "@/data/generated/pets";
import { guides } from "@/data/guides";
import { progression } from "@/data/progression";
import { runeRules } from "@/data/runes";
import { updates } from "@/data/updates";
import { GLOSSARY } from "@/lib/glossary";
import { hasPlaceholders } from "@/lib/jutsu-text";
import type {
  Bijuu,
  Card,
  CardFilters,
  DataConflict,
  Equipment,
  EquipmentSet,
  EquipmentType,
  Gap,
  Guide,
  Item,
  ItemUse,
  Pet,
  PetPromotion,
  Rune,
  RuneRules,
  SearchEntry,
  Update,
  UpgradeStep,
} from "@/types/wiki";
import { mergedCards as cards, mergedItems as items, mergedRunes as runes } from "./merge";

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

/** Cartas que começam com este equipamento, segundo o catálogo. */
export async function getCardsStartingWith(slug: string): Promise<Card[]> {
  return cards
    .filter((card) => Object.values(card.starterEquipment ?? {}).includes(slug))
    .sort((a, b) => b.stars - a.stars || byName(a, b));
}

export async function getCardsUsingEquipment(slug: string): Promise<Card[]> {
  return cards.filter((card) => card.recommendedEquipment.includes(slug)).sort(byName);
}

/* Equipamentos e sets ----------------------------------------------------- */

const TYPE_ORDER: Record<EquipmentType, number> = { arma: 0, armadura: 1, bandana: 2 };

export async function getEquipment(): Promise<Equipment[]> {
  return [...equipment].sort(
    (a, b) => b.stars - a.stars || TYPE_ORDER[a.type] - TYPE_ORDER[b.type] || byName(a, b),
  );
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

/** Bijuus na ordem do catálogo (Shukaku a Juubi). */
export async function getBijuus(): Promise<Bijuu[]> {
  return bijuus;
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

const CATEGORY_ORDER: Record<Item["category"], number> = {
  material: 0,
  consumivel: 1,
  moeda: 2,
  fragmento: 3,
};

export async function getItems(): Promise<Item[]> {
  return [...items].sort((a, b) => CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category] || byName(a, b));
}

export async function getItemBySlug(slug: string): Promise<Item | undefined> {
  return items.find((item) => item.slug === slug);
}

const rankLabel = (rank: { stars: number; plus?: number }) =>
  `${rank.stars}★${rank.plus ? `+${rank.plus}` : ""}`;

/** Onde o item é usado, segundo os dados: melhorias de equipamento, promoção de pets, fragmentos. */
export async function getItemUses(item: Item): Promise<ItemUse[]> {
  const uses: ItemUse[] = equipment.flatMap((piece) => {
    const steps = (piece.upgrades ?? []).flatMap((step) =>
      step.costs.filter((cost) => cost.itemSlug === item.slug).map((cost) => ({ rank: step.to, cost })),
    );
    if (steps.length === 0) return [];
    return [
      {
        label: `Melhoria de ${piece.name}`,
        href: `/equipamentos/${piece.slug}/#melhorias`,
        detail: steps.map(({ rank, cost }) => `${cost.quantity}× para ${rankLabel(rank)}`).join(", "),
      },
    ];
  });
  if (petPromotion.stoneItemSlug === item.slug) {
    uses.push({ label: "Promoção de pets", href: "/pets/#promocao" });
  }
  if (item.fragmentOf) {
    const card = cards.find((entry) => entry.slug === item.fragmentOf);
    if (card) uses.push({ label: `Fragmento de ${card.name}`, href: `/cartas/${card.slug}/` });
  }
  return uses;
}

/* Pets -------------------------------------------------------------------- */

export async function getPets(): Promise<Pet[]> {
  return pets;
}

export async function getPetBySlug(slug: string): Promise<Pet | undefined> {
  return pets.find((pet) => pet.slug === slug);
}

export async function getPetPromotion(): Promise<PetPromotion> {
  return petPromotion;
}

/* Progressão -------------------------------------------------------------- */

/** Passos de melhoria de estrela, iguais para todas as cartas. */
export async function getProgression(): Promise<UpgradeStep[]> {
  return progression;
}

/** Passos que uma carta percorre da estrela inicial até a máxima. */
export async function getCardProgression(card: Card): Promise<UpgradeStep[]> {
  return progression.filter(
    (step) =>
      step.from.stars >= card.stars &&
      (step.to.stars < card.maxStars ||
        (step.to.stars === card.maxStars && (step.to.plus ?? 0) <= (card.maxPlus ?? 3))),
  );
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

/* Conflitos e lacunas ------------------------------------------------------ */

const cardLink = (card: Card) => ({ name: card.name, href: `/cartas/${card.slug}/` });

/** Divergências entre o que a wiki registrou no jogo e o catálogo extraído do APK. */
export async function getConflicts(): Promise<DataConflict[]> {
  const statConflicts = cards.filter((card) => card.baseStatsConflict).sort(byName);
  const jutsuConflicts = cards
    .filter((card) => card.jutsus.some((jutsu) => jutsu.altNames?.length))
    .sort(byName);
  const runeConflicts = runes.filter((rune) =>
    rune.values.some((value, index) => value !== null && value !== rune.catalogValues?.[index]),
  );
  const fury = bijuus.filter((bijuu) => bijuu.furySkillCode && !bijuu.furyAttack);

  const generated: DataConflict[] = [
    {
      topic: "Atributos base que não conferem com a ficha",
      description:
        "Em quase todas as cartas, os status vistos no Atlas são os atributos base do catálogo multiplicados por um fator fixo por estrela. Nestas cartas, quase todas skins, isso não acontece: o catálogo parece repetir os valores de outra versão do personagem.",
      resolution:
        "A wiki mantém os status vistos no jogo e mostra os atributos base do catálogo com um aviso.",
      affects: statConflicts.map(cardLink),
    },
    {
      topic: "Valores das runas: jogo × catálogo",
      description:
        "O nível 1 confere em todas as runas e a Vida confere em todos os níveis. Nas outras, os valores do catálogo são maiores que os vistos nas capturas a partir do nível 3 ou 4 (Crítico nível 10: 5.820 no jogo, 7.943 no catálogo).",
      resolution:
        "A wiki mostra o valor visto no jogo como principal e o do catálogo ao lado. Nos níveis ainda não vistos, só o do catálogo.",
      affects: runeConflicts.map((rune) => ({ name: rune.name, href: `/runas/${rune.slug}/` })),
    },
    {
      topic: "Nomes de jutsu diferentes no catálogo",
      description:
        "Nestas cartas, o nome de um jutsu no catálogo é diferente do visto na ficha do jogo (por exemplo, Kagemane no Jutsu × Insetos Devastadores).",
      resolution:
        "A wiki mantém o nome e o texto vistos na ficha e guarda o nome do catálogo como nome alternativo, para a busca achar os dois.",
      affects: jutsuConflicts.map(cardLink),
    },
    {
      topic: "Ataque de fúria das bijuus",
      description:
        "No catálogo, o golpe de cada bijuu aponta para o código de um jutsu de carta (Shukaku e Kokuo → Tornado Cortante; Matatabi e Isobu → Esfera Espiral). Parece reaproveitamento de código, não o golpe real.",
      resolution: "A wiki guarda o código e deixa o ataque de fúria a confirmar.",
      affects: fury.map((bijuu) => ({ name: bijuu.name, href: `/bijuus/${bijuu.slug}/` })),
    },
  ];
  return [...generated, ...manualConflicts].filter((conflict) => conflict.affects.length > 0);
}

/** Monta a lista de regras não confirmadas a partir dos campos vazios nos dados. */
export async function getGaps(): Promise<Gap[]> {
  const missingQuantity = progression.some((step) =>
    step.costs.some((cost) => cost.kind !== "carta" && cost.quantity === undefined),
  );
  const withoutLevels = cards.filter((card) => card.levels.length === 0).sort(byName);
  const placeholderCards = cards
    .filter((card) => card.jutsus.some((jutsu) => hasPlaceholders(jutsu.description)))
    .sort(byName);
  const untranslated = cards.filter((card) => card.jutsus.some((jutsu) => !jutsu.name)).sort(byName);
  const noSource = cards.filter((card) => !card.obtainedFrom && !card.unobtainable).sort(byName);
  const itemsNoSource = items.filter((item) => !item.source);
  const itemsNoImage = items.filter((item) => !item.image).sort(byName);
  const equipmentNoImage = equipment.filter((piece) => !piece.image);
  const bijuusNoImage = bijuus.filter((bijuu) => !bijuu.image);
  const petsNoImage = pets.filter((pet) => !pet.image);

  const gaps: Gap[] = [
    {
      topic: "Detalhes da melhoria de cartas",
      description:
        "A sequência de evolução de 2★ a 6★ e os custos em cartas estão confirmados. Ainda falta confirmar quantos Itens de evolução e Certificados de Nível cada passo consome, qual estrela precisam ter as cópias usadas em 4★, e quanto de status cada passo concede. O catálogo extraído do jogo não traz os custos de evolução das cartas.",
      affects: missingQuantity
        ? [
            { name: "Guia de melhoria de cartas", href: "/guias/melhoria-de-cartas/" },
            { name: "Certificado de Nível", href: "/cartas/certificado-de-nivel/" },
          ]
        : [],
    },
    {
      topic: "Status por estrela das cartas novas",
      description:
        "O catálogo do jogo traz só os atributos base de cada personagem, não os valores de cada estrela. Estas cartas ainda não foram vistas no Atlas, então os status por estrela estão a confirmar.",
      affects: withoutLevels.map(cardLink),
    },
    {
      topic: "Valores dos jutsus calculados na partida",
      description:
        "Os textos do catálogo têm campos como {damage}, {heal} e {rounds}, que o jogo calcula durante a partida. Esses números não puderam ser extraídos e aparecem como “a confirmar” até serem vistos na ficha.",
      affects: placeholderCards.map(cardLink),
    },
    {
      topic: "Jutsus sem texto em português",
      description:
        "Nove códigos de jutsu do catálogo não têm nome nem descrição em português. Nas cartas já vistas no jogo, a wiki usa o texto da ficha; nestas, o jutsu fica a confirmar.",
      affects: untranslated.map(cardLink),
    },
    {
      topic: "Personagens do catálogo fora da wiki",
      description: pendingCharacters
        .map((entry) => `${entry.name}: ${entry.reason.charAt(0).toLowerCase()}${entry.reason.slice(1)}`)
        .concat("Por isso ainda não têm página de carta.")
        .join(" "),
      affects: pendingCharacters.length > 0 ? [{ name: "Cartas", href: "/cartas/" }] : [],
    },
    {
      topic: "Origem das cartas",
      description:
        "O catálogo não traz a origem (“Obter caminho”) destas cartas. Isso não quer dizer que sejam chefes ou que não existam no jogo.",
      affects: noSource.map(cardLink),
    },
    {
      topic: "Bijuus: bônus de equipe e ataque de fúria",
      description:
        "O catálogo traz o ataque base, o nível máximo e o medidor de fúria (máximo, ganho por ataque e valor inicial), mas não o bônus que a bijuu dá à equipe nem o golpe real de fúria.",
      affects: bijuus
        .filter((bijuu) => !bijuu.teamBonus || !bijuu.furyAttack)
        .map((bijuu) => ({ name: bijuu.name, href: `/bijuus/${bijuu.slug}/` })),
    },
    {
      topic: "Significado de campos do catálogo",
      description:
        "Alguns campos aparecem no catálogo sem explicação: o bônus de cura (cured) das cartas; os bônus de armadura, penetração e cura dos equipamentos, que valem 1 (a unidade não está clara); o valor em prata e a síntese dos itens; e, na promoção de pets, starSpeed, standardTalent, precisionScale, durabilityScale e promoteQuality. As bijuus têm ainda armorBreak 20.000 e absorbAtk.",
      affects: [
        { name: "Equipamentos", href: "/equipamentos/" },
        { name: "Itens", href: "/itens/" },
        { name: "Pets", href: "/pets/" },
        { name: "Glossário", href: "/glossario/#bonus-cura" },
      ],
    },
    {
      topic: "Taxas de obtenção de itens e moedas",
      description: `As fontes gerais já são conhecidas: jornada, prêmios diários, semanais e mensais e compra com dinheiro real, entre outras. O catálogo traz a origem de parte dos itens, mas não a taxa de nenhum, e ${itemsNoSource.length} itens não têm origem registrada.`,
      affects: [{ name: "Itens", href: "/itens/" }],
    },
    {
      topic: "Imagens que faltam",
      description: `A extração não trouxe imagem para ${petsNoImage.length === 1 ? "1 pet" : `${petsNoImage.length} pets`}, para ${bijuusNoImage.length} bijuus, para ${itemsNoImage.length} itens e para ${equipmentNoImage.length === 1 ? "1 equipamento" : `${equipmentNoImage.length} equipamentos`}.`,
      affects: [
        ...petsNoImage.map((pet) => ({ name: pet.name, href: `/pets/${pet.slug}/` })),
        ...bijuusNoImage.map((bijuu) => ({ name: bijuu.name, href: `/bijuus/${bijuu.slug}/` })),
        ...equipmentNoImage.map((piece) => ({ name: piece.name, href: `/equipamentos/${piece.slug}/` })),
        ...itemsNoImage.map((item) => ({ name: item.name, href: `/itens/${item.slug}/` })),
      ],
    },
    {
      topic: "Arte dos pets",
      description:
        "No jogo, a arte dos pets não está ligada ao id de cada um (os arquivos se chamam mount02 a mount19). A wiki ligou cada arte ao pet comparando o desenho com o nome. Falta conferir na tela de pets do jogo.",
      affects: pets.filter((pet) => pet.image).map((pet) => ({ name: pet.name, href: `/pets/${pet.slug}/` })),
    },
    {
      topic: "Sets de equipamento",
      description:
        "O catálogo extraído não traz sets de equipamento. A wiki não inventa nomes nem valores: a seção aparece como “Em desenvolvimento” até haver dados confirmados.",
      affects:
        equipmentSets.length === 0 ? [{ name: "Sets de equipamento", href: "/equipamentos/sets/" }] : [],
    },
  ];

  return gaps.filter((gap) => gap.affects.length > 0);
}

/* Busca ------------------------------------------------------------------- */

const starLabel = (stars: number) => `${stars}★`;
const EQUIPMENT_TYPE_LABELS: Record<EquipmentType, string> = {
  arma: "Arma",
  armadura: "Armadura",
  bandana: "Bandana",
};

/** Entradas do índice de busca, gravado em public/search-index.json no build. */
export async function getSearchEntries(): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [
    ...cards.map((card) => ({
      kind: "carta" as const,
      title: card.name,
      href: `/cartas/${card.slug}/`,
      detail: `Carta · ${card.class}`,
      keywords: [
        card.summary,
        card.obtainedFrom ?? "",
        ...card.jutsus.flatMap((jutsu) => [jutsu.name ?? "", ...(jutsu.altNames ?? [])]),
      ].join(" "),
    })),
    ...equipment.map((piece) => ({
      kind: "equipamento" as const,
      title: piece.name,
      href: `/equipamentos/${piece.slug}/`,
      detail: `${EQUIPMENT_TYPE_LABELS[piece.type]} ${starLabel(piece.stars)}`,
      keywords: [piece.summary, ...(piece.forms ?? []).map((form) => form.name)].join(" "),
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
      detail: bijuu.stars ? `Bijuu ${starLabel(bijuu.stars)}` : "Bijuu",
      keywords: bijuu.summary,
    })),
    ...runes.map((rune) => ({
      kind: "runa" as const,
      title: rune.name,
      href: `/runas/${rune.slug}/`,
      detail: "Runa",
      keywords: `${rune.summary} ${rune.description ?? ""}`,
    })),
    ...items.map((item) => ({
      kind: "item" as const,
      title: item.name,
      href: `/itens/${item.slug}/`,
      detail: "Item",
      keywords: item.summary,
    })),
    ...pets.map((pet) => ({
      kind: "pet" as const,
      title: pet.name,
      href: `/pets/${pet.slug}/`,
      detail: "Pet",
      keywords: pet.summary,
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
