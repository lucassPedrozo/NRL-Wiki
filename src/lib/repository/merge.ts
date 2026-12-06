/**
 * Junção das observações escritas à mão (src/data) com o catálogo extraído do APK
 * (src/data/generated). Regra geral: o que foi visto no jogo tem prioridade; o catálogo completa
 * o que falta. As exceções aprovadas ficam em src/data/conflicts.ts.
 */
import { cards as handCards } from "@/data/cards";
import { atlasCards } from "@/data/cards-atlas";
import { cardDecisions } from "@/data/conflicts";
import { catalogCharacters } from "@/data/generated/characters";
import { catalogItems } from "@/data/generated/items";
import { catalogRunes } from "@/data/generated/runes";
import { items as handItems } from "@/data/items";
import { runes as observedRunes } from "@/data/runes";
import { slugify } from "@/lib/slugify";
import type { CatalogCharacter } from "@/types/catalog";
import type { Card, CardSetBonus, Item, Jutsu, Rune } from "@/types/wiki";

const sameName = (a: string, b: string) => slugify(a) === slugify(b);

/** Guarda o código do catálogo e, quando o nome do catálogo difere, o nome dele como alternativo. */
function withCatalogJutsu(jutsu: Jutsu, catalog: Jutsu | undefined): Jutsu {
  if (!catalog) return jutsu;
  const altNames =
    catalog.name && jutsu.name && !sameName(catalog.name, jutsu.name) ? [catalog.name] : undefined;
  return { ...jutsu, code: catalog.code, ...(altNames ? { altNames } : {}) };
}

/** O catálogo completa o adicional do conjunto só quando as linhas vistas são o começo dele. */
function mergeSetBonuses(observed: CardSetBonus[], catalog: CardSetBonus[]) {
  if (observed.length === 0 || catalog.length <= observed.length) return observed;
  const prefix = observed.every((row, index) => JSON.stringify(row) === JSON.stringify(catalog[index]));
  return prefix ? catalog : observed;
}

function cardFromCatalog(catalog: CatalogCharacter, observed?: Card): Card {
  const base = {
    gameId: catalog.gameId,
    maxStars: catalog.maxStars,
    maxPlus: catalog.maxPlus,
    baseStats: catalog.baseStats,
    baseStatsConflict: catalog.baseStatsConflict,
    starterEquipment: catalog.starterEquipment,
    inSummonPool: catalog.inSummonPool,
    fragment: catalog.fragment,
  };

  if (!observed) {
    const active = catalog.jutsus.find((jutsu) => jutsu.kind === "ativa");
    return {
      ...base,
      slug: catalog.slug,
      name: catalog.name,
      summary: `Carta de ${catalog.class} de ${catalog.stars}★${active?.name ? `, com o jutsu ${active.name}` : ""}.`,
      stars: catalog.stars,
      class: catalog.class,
      levels: [],
      jutsus: catalog.jutsus,
      obtainedFrom: catalog.source,
      // Como nas fichas vistas, o adicional do conjunto só aparece em cartas que chegam a 6★.
      setBonuses: catalog.maxStars === 6 ? catalog.setBonuses : [],
      recommendedEquipment: [],
      updatedAt: catalog.updatedAt,
      image: catalog.image,
    };
  }

  const decision = cardDecisions[observed.slug] ?? {};
  const catalogBasic = catalog.jutsus.find((jutsu) => jutsu.kind === "comum");
  const catalogActive = catalog.jutsus.find((jutsu) => jutsu.kind === "ativa");
  return {
    ...observed,
    ...base,
    stars: decision.stars ?? observed.stars,
    jutsus: observed.jutsus.map((jutsu) =>
      withCatalogJutsu(
        jutsu,
        jutsu.kind === "comum" ? catalogBasic : jutsu.kind === "ativa" ? catalogActive : undefined,
      ),
    ),
    obtainedFrom: decision.keepObservedSource
      ? observed.obtainedFrom
      : (catalog.source ?? observed.obtainedFrom),
    setBonuses: mergeSetBonuses(observed.setBonuses, catalog.setBonuses),
    updatedAt: observed.updatedAt > catalog.updatedAt ? observed.updatedAt : catalog.updatedAt,
  };
}

const observedBySlug = new Map([...handCards, ...atlasCards].map((card) => [card.slug, card]));

export const mergedCards: Card[] = catalogCharacters.map((catalog) =>
  cardFromCatalog(catalog, catalog.wikiSlug ? observedBySlug.get(catalog.wikiSlug) : undefined),
);

// Toda carta escrita à mão precisa ter um personagem no catálogo; senão ela sumiria da wiki.
for (const slug of observedBySlug.keys()) {
  if (!mergedCards.some((card) => card.slug === slug)) {
    throw new Error(`A carta ${slug} não tem correspondente no catálogo. Rode scripts/import-extracao.ts.`);
  }
}

/* Itens ---------------------------------------------------------------------------------- */

const handItemByGameId = new Map(handItems.flatMap((item) => (item.gameId ? [[item.gameId, item]] : [])));

export const mergedItems: Item[] = [
  ...catalogItems.map((item) => {
    const hand = item.gameId ? handItemByGameId.get(item.gameId) : undefined;
    return hand ? { ...item, ...hand, image: hand.image ?? item.image } : item;
  }),
  ...handItems.filter((item) => !item.gameId || !catalogItems.some((entry) => entry.gameId === item.gameId)),
];

/* Runas ---------------------------------------------------------------------------------- */

export const mergedRunes: Rune[] = observedRunes.map(({ gameAttribute, ...rune }) => {
  const catalog = catalogRunes.find((entry) => entry.gameAttribute === gameAttribute);
  return {
    ...rune,
    summary:
      rune.attribute === rune.name
        ? `Aumenta ${rune.name} da carta.`
        : `Aumenta ${rune.name} da carta. No jogo, o bônus aparece como “${rune.attribute}”.`,
    ...(catalog
      ? { catalogValues: catalog.values, description: catalog.description, source: catalog.source }
      : {}),
  };
});
