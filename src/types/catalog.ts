/**
 * Formato dos arquivos de src/data/generated, escritos por scripts/import-extracao.ts a partir
 * do catálogo extraído do APK. A camada de repositório junta estes dados com as observações
 * escritas à mão (src/data/cards.ts, cards-atlas.ts, runes.ts, items.ts).
 */
import type {
  CardClass,
  CardFragment,
  CardSetBonus,
  EquipmentType,
  FullStats,
  ImageAsset,
  Jutsu,
  Stars,
} from "./wiki";

export interface CatalogCharacter {
  gameId: string;
  name: string;
  /** Slug da carta. Igual a `wikiSlug` quando a carta já existia na wiki. */
  slug: string;
  /** Carta escrita à mão (cards.ts / cards-atlas.ts) que corresponde a este personagem. */
  wikiSlug?: string;
  stars: Stars;
  maxStars: Stars;
  maxPlus?: number;
  class: CardClass;
  source?: string;
  inSummonPool: boolean;
  baseStats: FullStats;
  /** Os status vistos na ficha não conferem com `baseStats` (ver o script). */
  baseStatsConflict?: boolean;
  starterEquipment: Partial<Record<EquipmentType, string>>;
  /** Jutsus do catálogo: `comum` (basic) e `ativa` (special). */
  jutsus: Jutsu[];
  /** `suitBonus` do catálogo, nas posições 5★+1, 5★+2, 5★+3 e 6★. */
  setBonuses: CardSetBonus[];
  /** Arte extraída, convertida só para cartas sem imagem na wiki. */
  image?: ImageAsset;
  fragment?: CardFragment & { gameId: string };
  updatedAt: string;
}

/** Personagem do catálogo que a wiki ainda não publica como carta. */
export interface CatalogPendingCharacter {
  gameId: string;
  name: string;
  reason: string;
}

export interface CatalogRune {
  /** `attributeType` do catálogo (Armor, Critico, Hp...). */
  gameAttribute: string;
  name: string;
  values: number[];
  description: string;
  source?: string;
}
