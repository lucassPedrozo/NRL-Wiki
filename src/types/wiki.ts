/**
 * Modelo de dados da wiki.
 *
 * Campos opcionais (`?`) representam regras do jogo ainda não confirmadas.
 * Quando vazios, a interface mostra "a confirmar" e o item entra na página /a-confirmar/.
 */

export type Stars = 1 | 2 | 3 | 4 | 5 | 6;

export const STAR_VALUES: readonly Stars[] = [1, 2, 3, 4, 5, 6];

/** Imagem otimizada fornecida depois. Sem ela, a interface usa um placeholder neutro. */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Entity {
  slug: string;
  name: string;
  summary: string;
  /** Valores provisórios: a página mostra o selo "Valores provisórios". */
  mock: boolean;
  /** Data ISO (AAAA-MM-DD) da última revisão do verbete. */
  updatedAt: string;
  image?: ImageAsset;
}

/** O conjunto de atributos é provisório até a confirmação dos nomes usados no jogo. */
export interface Stats {
  vida: number;
  ataque: number;
  defesa: number;
  velocidade: number;
}

export type StatKey = keyof Stats;

/** "comum" e "ativa" são os rótulos usados no jogo ("Habilidade Comum", "Habilidade Ativa"). */
export type JutsuKind = "comum" | "ativa" | "passiva" | "combo";

export interface Jutsu {
  name: string;
  kind: JutsuKind;
  description: string;
  chakraCost?: number;
}

/** Estágio de uma carta: estrela + reforço "+N" dentro da estrela (4★+1, 5★+3...). */
export interface CardRank {
  stars: Stars;
  plus?: number;
}

/** Custo de um passo de melhoria. */
export type UpgradeCost =
  /** Cópias da própria carta. `rank` é a estrela/reforço exigido da cópia, quando informado. */
  | { kind: "carta"; quantity: number; rank?: CardRank }
  /** Item consumido. Sem `quantity`, a quantidade ainda não foi confirmada. */
  | { kind: "item"; name: string; itemSlug?: string; quantity?: number };

export interface UpgradeStep {
  from: CardRank;
  to: CardRank;
  costs: UpgradeCost[];
  /** Ganho de status do passo. A confirmar. */
  formula?: string;
}

/** Classes mostradas no jogo e no site oficial. */
export type CardClass = "Ataque" | "Defesa" | "Cura" | "Equilíbrio" | "Híbrido";

/** Status da carta em uma estrela, no nível 1 (como o Atlas do jogo exibe). */
export interface CardStarLevel {
  stars: Stars;
  /** Nível máximo nessa estrela ("Nv 1/10" → 10). */
  levelCap: number;
  ataque: number;
  vida: number;
  /** Quinto valor da ficha, exibido com um ícone de ninja e sem rótulo. Significado a confirmar. */
  unlabeled?: number;
  /** Arte da carta nessa estrela. */
  image?: ImageAsset;
}

/** Linha do bloco "Adicional do Conjunto" da ficha da carta. */
export interface CardSetBonus {
  stars: Stars;
  /** "+N" mostrado ao lado da estrela (5★ +1, +2, +3). Significado a confirmar. */
  plus?: number;
  bonus: Partial<Stats>;
}

export interface Card extends Entity {
  /** Estrela inicial no Atlas do jogo. */
  stars: Stars;
  maxStars: Stars;
  class: CardClass;
  levels: CardStarLevel[];
  jutsus: Jutsu[];
  /** "Obter caminho" na ficha do jogo. */
  obtainedFrom?: string;
  /** A ficha não mostra "Obter caminho": a carta ainda não pode ser obtida no jogo. */
  unobtainable?: boolean;
  /** Carta de material (Sushi, Estátua de Sapo...), usada para evoluir outras cartas. */
  material?: boolean;
  setBonuses: CardSetBonus[];
  recommendedEquipment: string[];
  element?: string;
}

export type EquipmentSlot = 1 | 2 | 3;

export interface Equipment extends Entity {
  stars: Stars;
  slot: EquipmentSlot;
  statBonus: Partial<Stats>;
  setSlug?: string;
}

export interface EquipmentSet extends Entity {
  stars: 5 | 6;
  pieces: [string, string, string];
  /** Valor numérico do bônus de set. A confirmar. */
  bonus?: Partial<Stats>;
}

export interface Bijuu extends Entity {
  /** Bônus concedido à equipe no início da batalha. */
  teamBonus: Partial<Stats>;
  /** Ataque executado sozinho quando o medidor de fúria enche. */
  furyAttack: Jutsu;
  furyMax?: number;
}

export interface Rune extends Entity {
  /** Sigla do bônus como aparece no jogo (ex.: "SEP", "CRÍ"). */
  attribute: string;
  /**
   * Valor do atributo em cada nível, do 1 ao 10 (índice 0 = nível 1).
   * `null` = valor daquele nível ainda não registrado.
   */
  values: (number | null)[];
  /**
   * Valores aproximados para os níveis sem registro, calculados pela curva de crescimento
   * dos níveis conhecidos (mesmo índice de `values`). Sempre exibidos como aproximação.
   */
  estimates?: (number | null)[];
  /** Como as estimativas foram calculadas. */
  estimateNote?: string;
  source?: string;
}

/** Regras de fusão e custo das runas, iguais para todas. */
export interface RuneRules {
  maxLevel: number;
  /** Preço de uma runa nível 1, em ouro. */
  baseGoldCost: number;
  /** Quantas runas do nível anterior são fundidas para formar uma do nível seguinte. */
  fusionInputs: number;
  /** Formato do ícone da runa em cada nível (índice 0 = nível 1); `null` = não registrado. */
  shapes?: (string | null)[];
}

export type ItemCategory = "material" | "moeda" | "consumivel";

export interface Item extends Entity {
  category: ItemCategory;
  description: string;
  usedFor: string;
  source?: string;
  dropRate?: string;
}

export type GuideCategory = "progressao" | "combate" | "eventos";

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  category: GuideCategory;
  order: number;
  updatedAt: string;
}

export interface TocEntry {
  id: string;
  title: string;
  level: 2 | 3;
}

export interface Update {
  date: string;
  title: string;
  href?: string;
}

/** Lacuna do jogo listada em /a-confirmar/. */
export interface Gap {
  topic: string;
  description: string;
  affects: { name: string; href: string }[];
}

export interface CardFilters {
  stars?: Stars[];
  query?: string;
}

export type SearchKind = "carta" | "equipamento" | "set" | "bijuu" | "runa" | "item" | "guia" | "termo";

export interface SearchEntry {
  kind: SearchKind;
  title: string;
  href: string;
  detail: string;
  keywords: string;
}
