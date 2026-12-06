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
  /** Arte com fundo transparente (extraída do jogo): exibida inteira, sem recorte. */
  fit?: "contain";
}

export interface Entity {
  slug: string;
  name: string;
  summary: string;
  /** Data ISO (AAAA-MM-DD) da última revisão do verbete. */
  updatedAt: string;
  image?: ImageAsset;
}

/** Atributos principais, os que o Atlas do jogo mostra. */
export interface Stats {
  vida: number;
  ataque: number;
  defesa: number;
  velocidade: number;
}

export type StatKey = keyof Stats;

/**
 * Atributos de combate do catálogo do jogo (extração do APK). Chances são frações (0,05 = 5%);
 * `danoCritico` é um multiplicador (1,7 = 170%).
 */
export interface CombatStats {
  armadura: number;
  /** `armorBreak` no jogo. Mesmo nome da runa que reduz a armadura do alvo. */
  penetracao: number;
  chanceCritico: number;
  danoCritico: number;
  durabilidade: number;
  evasao: number;
  precisao: number;
  /** `cured` no jogo. Efeito exato a confirmar. */
  cura: number;
}

export type CombatStatKey = keyof CombatStats;

export type FullStats = Stats & CombatStats;

export type FullStatKey = keyof FullStats;

/** "comum" e "ativa" são os rótulos usados no jogo ("Habilidade Comum", "Habilidade Ativa"). */
export type JutsuKind = "comum" | "ativa" | "passiva" | "combo";

export interface Jutsu {
  /** Sem nome: o código do jogo não tem texto em português. */
  name?: string;
  kind: JutsuKind;
  /**
   * Texto do jutsu. Campos entre chaves ({damage}, {rounds}...) são valores que o jogo calcula
   * durante a partida: a interface mostra cada um como "a confirmar".
   */
  description?: string;
  chakraCost?: number;
  /** Código do jutsu no catálogo do jogo. */
  code?: string;
  /** Outros nomes do mesmo jutsu (ex.: o nome do catálogo, quando difere do visto na ficha). */
  altNames?: string[];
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
  | { kind: "item"; name: string; itemSlug?: string; quantity?: number }
  /** Outra carta consumida como material (ex.: Certificado de Nível). */
  | { kind: "material"; name: string; cardSlug?: string; quantity?: number };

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

export interface CardFragment {
  /** Página do item, quando o fragmento tem uma. */
  itemSlug?: string;
  description?: string;
  source?: string;
  /** Síntese do catálogo: quantidade de fragmentos e prata. */
  synthesis?: { amount: number; silver: number };
}

export interface Card extends Entity {
  /** Id do personagem no catálogo do jogo. */
  gameId?: string;
  /** Estrela inicial no Atlas do jogo. */
  stars: Stars;
  maxStars: Stars;
  /** Reforço máximo dentro da estrela máxima (catálogo "4.2" → 4★+2). */
  maxPlus?: number;
  /** Atributos base do catálogo do jogo. Não são os valores de uma estrela específica. */
  baseStats?: FullStats;
  /** Os atributos base não conferem com os status vistos na ficha (ver /a-confirmar/). */
  baseStatsConflict?: boolean;
  /** Equipamento com que a carta começa, segundo o catálogo (slugs). */
  starterEquipment?: Partial<Record<EquipmentType, string>>;
  /** Está no grupo de invocação do catálogo. */
  inSummonPool?: boolean;
  fragment?: CardFragment;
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
}

export type EquipmentType = "arma" | "armadura" | "bandana";

/** Nome e texto que o equipamento assume a partir de uma estrela. */
export interface EquipmentForm {
  fromStars: Stars;
  name: string;
  text: string;
  image?: ImageAsset;
}

export interface EquipmentUpgradeCost {
  itemSlug: string;
  name: string;
  quantity: number;
}

/**
 * Materiais para subir o equipamento de `from` para `to`. No catálogo, cada etapa é indexada
 * pela estrela atual: a etapa "3" pede o Certificado de 3E +1, ou seja, leva de 3★ a 3★+1.
 */
export interface EquipmentUpgrade {
  from: CardRank;
  to: CardRank;
  costs: EquipmentUpgradeCost[];
}

export interface Equipment extends Entity {
  gameId?: string;
  stars: Stars;
  type: EquipmentType;
  statBonus: Partial<FullStats>;
  setSlug?: string;
  forms?: EquipmentForm[];
  upgrades?: EquipmentUpgrade[];
}

export interface EquipmentSet extends Entity {
  stars: 5 | 6;
  pieces: [string, string, string];
}

/** A bijuu como unidade de batalha, registrada no catálogo de personagens. */
export interface BijuuBattleUnit {
  gameId: string;
  class: CardClass;
  stats: FullStats;
  jutsus: Jutsu[];
}

export interface Bijuu extends Entity {
  gameId?: string;
  stars?: Stars;
  levelMax?: number;
  /** Ataque base do catálogo. */
  ataque?: number;
  /** Bônus concedido à equipe no início da batalha. */
  teamBonus?: Partial<Stats>;
  /** Ataque executado sozinho quando o medidor de fúria enche. */
  furyAttack?: Jutsu;
  /** Código do golpe no catálogo (o texto ligado a ele é de um jutsu de carta). */
  furySkillCode?: string;
  furyMax?: number;
  /** Fúria ganha a cada ataque. */
  furyPerAttack?: number;
  /** Fúria no início da batalha. */
  furyInitial?: number;
  source?: string;
  battle?: BijuuBattleUnit;
}

export interface Rune extends Entity {
  /** Sigla do bônus como aparece no jogo (ex.: "SEP", "CRÍ"). */
  attribute: string;
  /**
   * Valor visto no jogo em cada nível, do 1 ao 10 (índice 0 = nível 1).
   * `null` = nível ainda não visto no jogo.
   */
  values: (number | null)[];
  /** Valores do catálogo do jogo (extração do APK), mesmo índice de `values`. */
  catalogValues?: number[];
  /** Texto da runa no jogo. */
  description?: string;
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

export type ItemCategory = "material" | "moeda" | "consumivel" | "fragmento";

export interface Item extends Entity {
  gameId?: string;
  category: ItemCategory;
  description: string;
  /** Uso escrito à mão. Sem ele, a página mostra os usos ligados pelos dados ou "a confirmar". */
  usedFor?: string;
  source?: string;
  dropRate?: string;
  /** Valor em prata do catálogo. Significado exato a confirmar. */
  silverValue?: number;
  /** Síntese do catálogo: quantidade e prata. */
  synthesis?: { amount: number; silver: number };
  /** Carta de que este item é fragmento. */
  fragmentOf?: string;
}

/** Uso de um item ligado pelos dados do jogo. */
export interface ItemUse {
  label: string;
  href: string;
  detail?: string;
}

export interface Pet extends Entity {
  gameId: string;
  stars: Stars;
  description: string;
  speed: { min: number; max: number; initialBonus: number };
  source?: string;
}

export interface PetPromotionLevel {
  level: number;
  requiredSpeed: number;
  /** Pedras de promoção consumidas. */
  cost: number;
  damageReduction: number;
  precision: number;
  durability: number;
}

export interface PetPromotion {
  requiredStars: number;
  stoneItemSlug?: string;
  maxDamageReduction: number;
  maxBuff: number;
  levels: PetPromotionLevel[];
}

/** Divergência entre o que a wiki registrou no jogo e o catálogo extraído do APK. */
export interface DataConflict {
  topic: string;
  description: string;
  resolution: string;
  affects: { name: string; href: string }[];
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

export type SearchKind =
  "carta" | "equipamento" | "set" | "bijuu" | "runa" | "item" | "pet" | "guia" | "termo";

export interface SearchEntry {
  kind: SearchKind;
  title: string;
  href: string;
  detail: string;
  keywords: string;
}
