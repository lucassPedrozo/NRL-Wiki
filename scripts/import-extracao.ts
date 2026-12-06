/**
 * Importa o catálogo extraído do APK (extracao/wiki_data) para src/data/generated e converte
 * para WebP só as imagens que alguma página mostra.
 *
 *   npx tsx scripts/import-extracao.ts
 *
 * Rode de novo depois de cada nova extração (ver extracao/LEIAME.md). O script:
 * - nunca inventa valor: campo ausente no catálogo fica ausente ("a confirmar" na wiki);
 * - não altera os arquivos escritos à mão em src/data (cards.ts, cards-atlas.ts, runes.ts...):
 *   a junção com as observações do jogo acontece em src/lib/repository;
 * - nunca sobrescreve uma imagem de public/img que ele próprio não criou (lista em
 *   scripts/import-extracao.manifest.json).
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { format, resolveConfig } from "prettier";
import sharp from "sharp";
import { cards as handCards } from "../src/data/cards";
import { atlasCards } from "../src/data/cards-atlas";
import { items as handItems } from "../src/data/items";
import { slugify } from "../src/lib/slugify";
import type { CatalogCharacter, CatalogPendingCharacter, CatalogRune } from "../src/types/catalog";
import type {
  Bijuu,
  BijuuBattleUnit,
  Card,
  CardClass,
  CardSetBonus,
  Equipment,
  EquipmentForm,
  EquipmentType,
  FullStats,
  ImageAsset,
  Item,
  ItemCategory,
  Jutsu,
  Pet,
  PetPromotion,
  Stars,
} from "../src/types/wiki";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "extracao", "wiki_data");
const OUT = path.join(ROOT, "src", "data", "generated");
const PUBLIC = path.join(ROOT, "public");
const MANIFEST = path.join(ROOT, "scripts", "import-extracao.manifest.json");

/* Entradas do catálogo que não viram carta --------------------------------------------- */

/** Chefes de evento: ataque 10.000 e vida 19.000.000 (ou 0), fora da invocação. */
const BOSS_IDS = new Set(["6172", "6173", "6174", "6175", "6176", "6177"]);
/** Bijuus como unidade de batalha: os atributos vão para a página da bijuu. */
const BIJUU_UNIT_IDS: Record<string, string> = {
  "6178": "Kurama",
  "6179": "Son Goku",
  "6180": "Matatabi",
  "6181": "Isobu",
  "6182": "Kokuo",
  "6183": "Chomei",
};
/** Existem no catálogo, mas não se sabe se são obtíveis: listados em /a-confirmar/. */
const PENDING_IDS: Record<string, string> = {
  "6128": "Existe no catálogo; não se sabe se é obtível.",
  "6194": "Existe no catálogo; não se sabe se é obtível.",
};

/* Leitura ------------------------------------------------------------------------------ */

type Json = Record<string, unknown>;
const readJson = <T>(file: string): T => JSON.parse(readFileSync(path.join(SRC, "json", file), "utf8")) as T;
/** Data local (AAAA-MM-DD) em que o JSON foi gerado. toISOString() usaria UTC e poderia pular um dia. */
const fileDate = (file: string) => {
  const d = statSync(path.join(SRC, "json", file)).mtime;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

interface RawCharacter {
  id: string;
  name: string;
  path?: string | null;
  baseStar: string | number;
  maxStars: string | number;
  elementType: string;
  isInSummonPool: boolean;
  stats: Record<string, number>;
  equipment: { armorId?: string; weaponId?: string; bandanaId?: string };
  skills: { basic1?: string; basic2?: string; special?: string };
  suitBonus?: { attribute: string; value: number }[];
}
interface RawEquipment {
  id: string;
  name: string;
  type: "Weapon" | "Armor" | "Bandana";
  baseStar: number;
  stats: Record<string, number>;
  upgrades: { star: string; requires: { itemId: string; amount: number }[] }[];
  descriptions?: { fromStar: number; name: string; text: string }[];
}
interface RawItem {
  id: string;
  name: string;
  type: string;
  description: string;
  silverValue: number;
  tags: string[];
  isRune: boolean;
  attributeType: string | null;
  status: number;
  path: string;
  synthesisAmount?: number;
  synthesisSilver?: number;
}
interface RawBijuu {
  id: string;
  name: string;
  baseStar: number;
  levelMax: number;
  path: string;
  stats: { baseAttack: number };
  fury: { max: number; perAttack: number; initial: number };
  attackSkillId: string;
}
interface RawPet {
  id: string;
  name: string;
  baseStar: number;
  description: string;
  path?: string;
  stats: { initialSpeedBonus: number; maxSpeed: number; minSpeed: number };
}

const characters = readJson<RawCharacter[]>("characters.json");
const equipments = readJson<RawEquipment[]>("equipments.json");
const bagItems = readJson<{ items: RawItem[] }>("bag_items.json").items;
const bijuusRaw = readJson<RawBijuu[]>("bijuus.json");
const petsRaw = readJson<RawPet[]>("pets.json");
const petConfig = readJson<{ config: Json }>("pets_promote_config.json").config;
const skillTexts = readJson<{ skills: Record<string, { name?: string; description?: string | null }> }>(
  "textos_pt.json",
).skills;

interface ImageRow {
  catalogo: string;
  id: string;
  imagem: string;
  arquivo: string;
}
function readImageMap(): ImageRow[] {
  const text = readFileSync(path.join(SRC, "imagens", "mapa_imagens.csv"), "utf8").replace(/^\uFEFF/, "");
  const [header, ...lines] = text.split(/\r?\n/).filter(Boolean);
  const cols = header!.split(",");
  return lines.map((line) => {
    // Os nomes não têm vírgula; o caminho do arquivo é a última coluna.
    const parts = line.split(",");
    const row: Record<string, string> = {};
    cols.forEach((col, index) => {
      row[col] = col === "arquivo" ? parts.slice(index).join(",") : (parts[index] ?? "");
    });
    return row as unknown as ImageRow;
  });
}
const imageRows = readImageMap();
const imagesOf = (catalogo: string, id: string) =>
  imageRows.filter((row) => row.catalogo === catalogo && row.id === id);

/**
 * Arte dos pets. O jogo guarda os sprites como mount02...mount19, sem ligação com o id do pet; a
 * ligação em imagens/pets/mapa_pets.csv foi feita à mão, comparando cada arte com o nome do pet.
 */
function readPetImageMap(): Map<string, string> {
  const file = path.join(SRC, "imagens", "pets", "mapa_pets.csv");
  if (!existsSync(file)) return new Map();
  const [header, ...lines] = readFileSync(file, "utf8").replace(/^﻿/, "").split(/\r?\n/).filter(Boolean);
  const cols = header!.split(",");
  const idCol = cols.indexOf("id");
  const fileCol = cols.indexOf("arquivo");
  return new Map(lines.map((line) => line.split(",")).map((parts) => [parts[idCol]!, parts[fileCol]!]));
}
const petImages = readPetImageMap();

/* Utilidades --------------------------------------------------------------------------- */

const clean = (text: string | null | undefined) => {
  const value = (text ?? "").replace(/\s+/g, " ").trim();
  return value || undefined;
};
const normalizeName = (text: string) => slugify(text).replace(/-/g, "");
const asStars = (value: number): Stars => {
  if (value < 1 || value > 6 || !Number.isInteger(value)) throw new Error(`Estrela inválida: ${value}`);
  return value as Stars;
};
function parseMaxStars(value: string | number) {
  const [stars, plus] = String(value).split(".");
  return { maxStars: asStars(Number(stars)), maxPlus: plus ? Number(plus) : undefined };
}
function parseRank(value: string) {
  const [stars, plus] = value.split("+");
  return { stars: asStars(Number(stars)), ...(plus ? { plus: Number(plus) } : {}) };
}

const CLASS_BY_ELEMENT: Record<string, CardClass> = {
  Element_Attack: "Ataque",
  Element_Defense: "Defesa",
  Element_Cure: "Cura",
  Element_Balance: "Equilíbrio",
  Element_Hibrido: "Híbrido",
};
const EQUIPMENT_TYPE: Record<RawEquipment["type"], EquipmentType> = {
  Weapon: "arma",
  Armor: "armadura",
  Bandana: "bandana",
};
const EQUIPMENT_TYPE_LABEL: Record<EquipmentType, string> = {
  arma: "Arma",
  armadura: "Armadura",
  bandana: "Bandana",
};

function fullStats(stats: Record<string, number>): FullStats {
  return {
    vida: stats.hp ?? 0,
    ataque: stats.attack ?? 0,
    defesa: stats.defense ?? 0,
    velocidade: stats.speed ?? 0,
    armadura: stats.armor ?? 0,
    penetracao: stats.armorBreak ?? 0,
    chanceCritico: stats.criticalChance ?? 0,
    danoCritico: stats.criticalDamage ?? 0,
    durabilidade: stats.durabilityChance ?? 0,
    evasao: stats.evasionChance ?? 0,
    precisao: stats.precisionChance ?? 0,
    cura: stats.cured ?? 0,
  };
}

const EQUIPMENT_STAT: Record<string, keyof FullStats> = {
  attackBonus: "ataque",
  defenseBonus: "defesa",
  hpBonus: "vida",
  speedBonus: "velocidade",
  critical: "chanceCritico",
  durability: "durabilidade",
  evasion: "evasao",
  precision: "precisao",
  armorBonus: "armadura",
  armorBreakBonus: "penetracao",
  curedBonus: "cura",
};

/** Jutsu do catálogo. Código sem texto em português: nome e descrição ficam vazios. */
function catalogJutsu(code: string, kind: Jutsu["kind"]): Jutsu {
  const text = skillTexts[code];
  return {
    kind,
    code,
    ...(clean(text?.name) ? { name: clean(text?.name) } : {}),
    ...(clean(text?.description) ? { description: clean(text?.description) } : {}),
  };
}
function characterJutsus(raw: RawCharacter): Jutsu[] {
  const { basic1, basic2, special } = raw.skills;
  const list: Jutsu[] = [];
  if (basic1) list.push(catalogJutsu(basic1, "comum"));
  if (basic2 && basic2 !== basic1 && basic2 !== special) list.push(catalogJutsu(basic2, "comum"));
  if (special) list.push(catalogJutsu(special, "ativa"));
  return list;
}

/** `suitBonus[0..3]` = 5★+1, 5★+2, 5★+3, 6★. */
const SUIT_POSITIONS: { stars: Stars; plus?: number }[] = [
  { stars: 5, plus: 1 },
  { stars: 5, plus: 2 },
  { stars: 5, plus: 3 },
  { stars: 6 },
];
const SUIT_STAT: Record<string, "vida" | "ataque"> = { hp: "vida", attack: "ataque" };
function setBonuses(raw: RawCharacter): CardSetBonus[] {
  return (raw.suitBonus ?? []).flatMap((bonus, index) => {
    const position = SUIT_POSITIONS[index];
    const stat = SUIT_STAT[bonus.attribute];
    if (!position || !stat) {
      warn(`suitBonus desconhecido em ${raw.id} ${raw.name}: ${JSON.stringify(bonus)}`);
      return [];
    }
    return [{ ...position, bonus: { [stat]: bonus.value } }];
  });
}

const warnings: string[] = [];
function warn(message: string) {
  warnings.push(message);
}

/** Gera slugs únicos dentro de um catálogo; em colisão, acrescenta o id do jogo. */
function slugAllocator(reserved: Iterable<string> = []) {
  const used = new Set(reserved);
  return (name: string, id: string, preferred?: string) => {
    let slug = preferred ?? slugify(name);
    if (!preferred && used.has(slug)) slug = `${slug}-${slugify(id)}`;
    used.add(slug);
    return slug;
  };
}

/* Imagens ------------------------------------------------------------------------------ */

const previousManifest: string[] = existsSync(MANIFEST)
  ? (JSON.parse(readFileSync(MANIFEST, "utf8")) as string[])
  : [];
const manifest = new Set<string>();
const skippedImages: string[] = [];

/**
 * Converte um PNG da extração para WebP em public/img/<target>. Só sobrescreve arquivos que o
 * próprio script criou antes; um arquivo de outra origem é mantido e a imagem é ignorada.
 */
async function convertImage(
  source: string,
  target: string,
  alt: string,
  options: { maxSize?: number; fit?: "contain" } = {},
): Promise<ImageAsset | undefined> {
  const input = path.join(SRC, source);
  if (!existsSync(input)) {
    warn(`Imagem listada no mapa, mas ausente: ${source}`);
    return undefined;
  }
  const output = path.join(PUBLIC, "img", target);
  const relative = `img/${target}`;
  if (existsSync(output) && !previousManifest.includes(relative)) {
    skippedImages.push(relative);
    return undefined;
  }
  await mkdir(path.dirname(output), { recursive: true });
  let pipeline = sharp(input);
  if (options.maxSize) {
    pipeline = pipeline.resize({
      width: options.maxSize,
      height: options.maxSize,
      fit: "inside",
      withoutEnlargement: true,
    });
  }
  const info = await pipeline.webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(output);
  manifest.add(relative);
  return {
    src: `/${relative}`,
    width: info.width,
    height: info.height,
    alt,
    ...(options.fit ? { fit: options.fit } : {}),
  };
}

/* Itens (primeiro: os outros catálogos apontam para eles) ------------------------------- */

const itemSlug = slugAllocator();
const itemById = new Map<string, RawItem>(bagItems.map((item) => [item.id, item]));
const handItemByGameId = new Map(handItems.flatMap((item) => (item.gameId ? [[item.gameId, item]] : [])));
const slugByItemId = new Map<string, string>();
// Itens escritos à mão mantêm o slug (e a URL) que já têm.
for (const item of handItems)
  if (item.gameId) slugByItemId.set(item.gameId, itemSlug(item.name, item.gameId, item.slug));
for (const item of bagItems) {
  if (!slugByItemId.has(item.id)) slugByItemId.set(item.id, itemSlug(item.name, item.id));
}

const CURRENCY_TYPES = new Set([
  "gold",
  "silver",
  "Prata",
  "TokenGold",
  "TokenSilver",
  "TokenLendario",
  "TokenPet",
  "lua",
  "energy",
  "exp",
  "Medals Survival",
]);
const CURRENCY_NAMES = new Set(["Medalhas", "Renome"]);
function itemCategory(item: RawItem): ItemCategory {
  if (item.tags.includes("Frag")) return "fragmento";
  if (CURRENCY_TYPES.has(item.type) || CURRENCY_NAMES.has(item.name)) return "moeda";
  if (item.tags.includes("Material")) return "material";
  return "consumivel";
}

/* Personagens -------------------------------------------------------------------------- */

const observedCards: Card[] = [...handCards, ...atlasCards];
const CHARACTERS_DATE = fileDate("characters.json");

/**
 * Fatores de estrela observados nas fichas (2★ ×1, 3★ ×1,04, 4★ ×1,1, 5★ ×1,25, 6★ ×1,5).
 * Usados só para conferir se os atributos base do catálogo batem com os status vistos no jogo;
 * nunca para calcular valores exibidos.
 */
const STAR_FACTOR: Record<Stars, number> = { 1: 1, 2: 1, 3: 1.04, 4: 1.1, 5: 1.25, 6: 1.5 };
function statsMatchObserved(card: Card, base: FullStats) {
  return card.levels.every(
    (level) =>
      Math.abs(base.ataque * STAR_FACTOR[level.stars] - level.ataque) <= 1.01 &&
      Math.abs(base.vida * STAR_FACTOR[level.stars] - level.vida) <= 1.01,
  );
}

const playable = characters.filter(
  (raw) => !BOSS_IDS.has(raw.id) && !(raw.id in BIJUU_UNIT_IDS) && !(raw.id in PENDING_IDS),
);
const playableByName = new Map<string, RawCharacter[]>();
for (const raw of playable) {
  const key = normalizeName(raw.name);
  playableByName.set(key, [...(playableByName.get(key) ?? []), raw]);
}

const observedByGameId = new Map<string, Card>();
for (const card of observedCards) {
  const candidates = playableByName.get(normalizeName(card.name)) ?? [];
  if (candidates.length !== 1) {
    warn(`Carta da wiki sem correspondente único no catálogo: ${card.slug} (${candidates.length})`);
    continue;
  }
  observedByGameId.set(candidates[0]!.id, card);
}

const characterSlug = slugAllocator(observedCards.map((card) => card.slug));
const equipmentSlugById = new Map<string, string>();
const equipmentSlug = slugAllocator();
for (const raw of equipments) equipmentSlugById.set(raw.id, equipmentSlug(raw.name, raw.id));

/** Fragmentos (tag Frag) ligados ao personagem de mesmo nome, quando há um só. */
const fragmentByCharacter = new Map<string, RawItem>();
const linkedFragments = new Set<string>();
for (const item of bagItems.filter((entry) => entry.tags.includes("Frag"))) {
  const owners = playableByName.get(normalizeName(item.name)) ?? [];
  if (owners.length === 1 && !fragmentByCharacter.has(owners[0]!.id)) {
    fragmentByCharacter.set(owners[0]!.id, item);
    linkedFragments.add(item.id);
  }
}

/** Arte de maior estrela disponível; sem sufixo de estrela, a arte única. */
function bestArt(id: string) {
  const arts = imagesOf("characters", id).filter((row) => row.imagem.startsWith("arte"));
  const starOf = (row: ImageRow) => Number(/arte_(\d)estrelas/.exec(row.imagem)?.[1] ?? 0);
  return arts.sort((a, b) => starOf(b) - starOf(a))[0];
}

const catalogCharacters: CatalogCharacter[] = [];
for (const raw of playable) {
  const observed = observedByGameId.get(raw.id);
  const slug = observed?.slug ?? characterSlug(raw.name, raw.id);
  const baseStats = fullStats(raw.stats);
  const { maxStars, maxPlus } = parseMaxStars(raw.maxStars);
  const cardClass = CLASS_BY_ELEMENT[raw.elementType];
  if (!cardClass) throw new Error(`Elemento desconhecido: ${raw.elementType}`);

  const starterEquipment: Partial<Record<EquipmentType, string>> = {};
  const equipmentIds = {
    arma: raw.equipment.weaponId,
    armadura: raw.equipment.armorId,
    bandana: raw.equipment.bandanaId,
  };
  for (const [type, id] of Object.entries(equipmentIds) as [EquipmentType, string | undefined][]) {
    if (!id) continue;
    const equipmentSlugValue = equipmentSlugById.get(id);
    if (equipmentSlugValue) starterEquipment[type] = equipmentSlugValue;
    else warn(`Equipamento inicial ${id} de ${raw.name} não existe no catálogo`);
  }

  const fragmentRaw = fragmentByCharacter.get(raw.id);
  const fragment = fragmentRaw && {
    gameId: fragmentRaw.id,
    ...(handItemByGameId.has(fragmentRaw.id) ? { itemSlug: slugByItemId.get(fragmentRaw.id) } : {}),
    ...(clean(fragmentRaw.description) ? { description: clean(fragmentRaw.description) } : {}),
    ...(clean(fragmentRaw.path) ? { source: clean(fragmentRaw.path) } : {}),
    ...(fragmentRaw.synthesisAmount
      ? { synthesis: { amount: fragmentRaw.synthesisAmount, silver: fragmentRaw.synthesisSilver ?? 0 } }
      : {}),
  };

  // Imagem: só para cartas novas. As cartas da wiki mantêm as imagens que já têm.
  let image: ImageAsset | undefined;
  if (!observed) {
    const art = bestArt(raw.id);
    const star = art && /arte_(\d)estrelas/.exec(art.imagem)?.[1];
    if (art) {
      image = await convertImage(
        art.arquivo,
        `cartas/${slug}${star ? `-${star}` : ""}.webp`,
        star ? `Arte de ${raw.name} em ${star} estrelas` : `Arte de ${raw.name}`,
        { maxSize: 400, fit: "contain" },
      );
    }
  }

  catalogCharacters.push({
    gameId: raw.id,
    name: raw.name.trim(),
    slug,
    ...(observed ? { wikiSlug: observed.slug } : {}),
    stars: asStars(Number(raw.baseStar)),
    maxStars,
    ...(maxPlus ? { maxPlus } : {}),
    class: cardClass,
    ...(clean(raw.path) ? { source: clean(raw.path) } : {}),
    inSummonPool: raw.isInSummonPool,
    baseStats,
    ...(observed && !statsMatchObserved(observed, baseStats) ? { baseStatsConflict: true } : {}),
    starterEquipment,
    jutsus: characterJutsus(raw),
    setBonuses: setBonuses(raw),
    ...(image ? { image } : {}),
    ...(fragment ? { fragment } : {}),
    updatedAt: CHARACTERS_DATE,
  });
}

const pendingCharacters: CatalogPendingCharacter[] = characters
  .filter((raw) => raw.id in PENDING_IDS)
  .map((raw) => ({ gameId: raw.id, name: raw.name.trim(), reason: PENDING_IDS[raw.id]! }));

/* Equipamentos ------------------------------------------------------------------------- */

const EQUIPMENTS_DATE = fileDate("equipments.json");

function formatBonus(bonus: Partial<FullStats>) {
  const labels: Partial<Record<keyof FullStats, string>> = {
    ataque: "Ataque",
    defesa: "Defesa",
    vida: "HP",
    velocidade: "Velocidade",
    chanceCritico: "chance de crítico",
    durabilidade: "durabilidade",
    evasao: "evasão",
    precisao: "precisão",
    armadura: "armadura",
    penetracao: "penetração",
    cura: "bônus de cura",
  };
  // Chances e dano crítico vêm como fração (0,1 = 10%), como em src/lib/format.ts.
  const percent = new Set<keyof FullStats>([
    "chanceCritico",
    "danoCritico",
    "durabilidade",
    "evasao",
    "precisao",
  ]);
  return Object.entries(bonus)
    .map(([key, value]) => {
      const text = percent.has(key as keyof FullStats)
        ? `${String(Math.round(value * 1000) / 10).replace(".", ",")}%`
        : String(value).replace(".", ",");
      return `${labels[key as keyof FullStats]} +${text}`;
    })
    .join(", ");
}

const equipmentList: Equipment[] = [];
for (const raw of equipments) {
  const slug = equipmentSlugById.get(raw.id)!;
  const type = EQUIPMENT_TYPE[raw.type];
  const statBonus: Partial<FullStats> = {};
  for (const [key, value] of Object.entries(raw.stats)) {
    const stat = EQUIPMENT_STAT[key];
    if (!stat) warn(`Atributo de equipamento desconhecido: ${key}`);
    else if (value) statBonus[stat] = value;
  }

  const icons = imagesOf("equipments", raw.id).filter((row) => row.imagem.startsWith("rosto"));
  const iconFor = (stars: number) =>
    icons.find((row) => row.imagem === `rosto_${stars}estrelas`) ??
    (stars === raw.baseStar ? icons.find((row) => row.imagem === "rosto") : undefined);

  const forms: EquipmentForm[] = [];
  for (const form of raw.descriptions ?? []) {
    const icon = iconFor(form.fromStar);
    const image = icon
      ? await convertImage(
          icon.arquivo,
          `equipamentos/${slug}-${form.fromStar}.webp`,
          `Ícone de ${form.name}`,
        )
      : undefined;
    forms.push({
      fromStars: asStars(form.fromStar),
      name: form.name.trim(),
      text: form.text.trim(),
      ...(image ? { image } : {}),
    });
  }

  // Cada etapa é indexada pela estrela atual (a etapa "3" pede o Certificado de 3E +1): leva à
  // estrela da etapa seguinte. A última ("5+3") pede o Certificado de 6E e leva a 6★.
  const upgrades = raw.upgrades.map((step, index) => ({
    from: parseRank(step.star),
    to: raw.upgrades[index + 1]
      ? parseRank(raw.upgrades[index + 1]!.star)
      : { stars: asStars(parseRank(step.star).stars + 1) },
    costs: step.requires.map((cost) => {
      const item = itemById.get(cost.itemId);
      if (!item) throw new Error(`Item ${cost.itemId} da melhoria de ${raw.name} não existe`);
      return { itemSlug: slugByItemId.get(cost.itemId)!, name: item.name.trim(), quantity: cost.amount };
    }),
  }));

  const bonusText = formatBonus(statBonus);
  equipmentList.push({
    gameId: raw.id,
    slug,
    name: raw.name.trim(),
    summary: `${EQUIPMENT_TYPE_LABEL[type]} de ${raw.baseStar}★${bonusText ? ` com ${bonusText}` : ""}.`,
    stars: asStars(raw.baseStar),
    type,
    statBonus,
    forms,
    upgrades,
    updatedAt: EQUIPMENTS_DATE,
    ...(forms[0]?.image ? { image: forms[0].image } : {}),
  });
}

/* Itens com página --------------------------------------------------------------------- */

const ITEMS_DATE = fileDate("bag_items.json");
const itemList: Item[] = [];
for (const raw of bagItems) {
  if (raw.isRune) continue; // as runas têm a seção /runas/
  const hand = handItemByGameId.get(raw.id);
  if (linkedFragments.has(raw.id) && !hand) continue; // aparece na ficha da carta
  const slug = slugByItemId.get(raw.id)!;
  const name = raw.name.trim();
  const description = clean(raw.description);
  const face = imagesOf("bag_items", raw.id).find((row) => row.imagem === "faceItem");
  const image = face ? await convertImage(face.arquivo, `itens/${slug}.webp`, `Ícone de ${name}`) : undefined;
  const owner = linkedFragments.has(raw.id)
    ? catalogCharacters.find((character) => character.fragment?.gameId === raw.id)
    : undefined;
  itemList.push({
    gameId: raw.id,
    slug,
    name,
    summary: description ? (/^[^.!?]+[.!?]?/.exec(description)?.[0] ?? description) : "",
    category: itemCategory(raw),
    description: description ?? "",
    ...(clean(raw.path) ? { source: clean(raw.path) } : {}),
    silverValue: raw.silverValue,
    ...(raw.synthesisAmount
      ? { synthesis: { amount: raw.synthesisAmount, silver: raw.synthesisSilver ?? 0 } }
      : {}),
    ...(owner ? { fragmentOf: owner.slug } : {}),
    ...(image ? { image } : {}),
    updatedAt: ITEMS_DATE,
  });
}

/* Runas -------------------------------------------------------------------------------- */

const RUNE_NAME: Record<string, string> = { Hp: "Vida" };
const runeGroups = new Map<string, RawItem[]>();
for (const raw of bagItems.filter((item) => item.isRune)) {
  const key = raw.attributeType ?? "?";
  runeGroups.set(key, [...(runeGroups.get(key) ?? []), raw]);
}
const levelOf = (raw: RawItem) => Number(/-(\d+)$/.exec(raw.id)?.[1] ?? 0);
/** "Síntese de Runas e Lojas de Eventos" nos níveis 1–7 e "Síntese de Runas" nos níveis 8–10. */
function describeSources(levels: RawItem[]) {
  const groups: { from: number; to: number; path: string }[] = [];
  for (const raw of levels) {
    const value = clean(raw.path);
    if (!value) continue;
    const last = groups.at(-1);
    if (last && last.path === value && last.to === levelOf(raw) - 1) last.to = levelOf(raw);
    else groups.push({ from: levelOf(raw), to: levelOf(raw), path: value });
  }
  if (groups.length <= 1) return groups[0]?.path;
  return groups.map((group) => `Níveis ${group.from} a ${group.to}: ${group.path}`).join(". ");
}
const catalogRunes: CatalogRune[] = [...runeGroups.entries()].map(([attribute, levels]) => {
  const sorted = [...levels].sort((a, b) => levelOf(a) - levelOf(b));
  const name = sorted[0]!.name.replace(/\s+Nível\s+\d+$/, "").trim();
  return {
    gameAttribute: attribute,
    name: RUNE_NAME[name] ?? name,
    values: sorted.map((raw) => raw.status),
    description: clean(sorted[0]!.description) ?? "",
    ...(describeSources(sorted) ? { source: describeSources(sorted) } : {}),
  };
});

/* Bijuus ------------------------------------------------------------------------------- */

const BIJUUS_DATE = fileDate("bijuus.json");

/**
 * "Habilidade Ativa" de cada bijuu, lida na ficha do Atlas de Bestas do jogo em 06/12/2026 (captura
 * de tela de cada bijuu, conferida à mão). O catálogo só traz o código (attackSkillId), sem texto.
 * Todos mostram "Grito de Guerra: Ataque".
 */
const BIJUU_ACTIVE_SKILL: Record<string, { name: string; description: string }> = {
  "8500": {
    name: "Tornado Cortante",
    description:
      "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
  },
  "8501": {
    name: "Esfera Espiral",
    description: "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
  },
  "8502": {
    name: "Esfera Espiral",
    description: "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
  },
  "8503": {
    name: "Fogos Espirais",
    description:
      "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando 100% do ataque em cada um.",
  },
  "8504": {
    name: "Tornado Cortante",
    description:
      "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
  },
  "8505": {
    name: "Essência Vital",
    description:
      "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
  },
  "8506": {
    name: "Bênção Vital",
    description:
      "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de … (o texto continua além do que a tela mostrou: a confirmar).",
  },
  "8507": { name: "Onda Raivosa", description: "Libera uma onda gigante acertando todos os inimigos." },
  "8508": {
    name: "Shinra Tensei",
    description:
      "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
  },
  "8509": {
    name: "Bijuudama",
    description:
      "Concentra uma esfera de chakra e a arremessa sobre a formação inimiga; a explosão sacode o campo inteiro.",
  },
};
const bijuuList: Bijuu[] = [];
for (const raw of bijuusRaw) {
  const slug = slugify(raw.name);
  const unitId = Object.entries(BIJUU_UNIT_IDS).find(([, name]) => name === raw.name)?.[0];
  const unitRaw = unitId ? characters.find((entry) => entry.id === unitId) : undefined;
  const battle: BijuuBattleUnit | undefined = unitRaw && {
    gameId: unitRaw.id,
    class: CLASS_BY_ELEMENT[unitRaw.elementType]!,
    stats: fullStats(unitRaw.stats),
    jutsus: characterJutsus(unitRaw),
  };
  const art = imagesOf("bijuus", raw.id).find((row) => row.imagem === "arte_guilda");
  // Cinco bijuus não têm arte nos arquivos do jogo; o recorte da ficha do Atlas (06/12/2026) fica em
  // imagens/bijuus/<id>_<nome>__atlas.png.
  const atlasArt = `imagens/bijuus/${raw.id}_${raw.name.trim().replace(/ /g, "_")}__atlas.png`;
  const artFile = art?.arquivo ?? (existsSync(path.join(SRC, atlasArt)) ? atlasArt : undefined);
  const image = artFile
    ? await convertImage(artFile, `bijuus/${slug}.webp`, `Arte de ${raw.name}`, {
        maxSize: 480,
        fit: "contain",
      })
    : undefined;
  bijuuList.push({
    gameId: raw.id,
    slug,
    name: raw.name.trim(),
    summary: `Bijuu de ${raw.baseStar}★, nível máximo ${raw.levelMax}.`,
    stars: asStars(raw.baseStar),
    levelMax: raw.levelMax,
    ataque: raw.stats.baseAttack,
    furySkillCode: raw.attackSkillId,
    ...(BIJUU_ACTIVE_SKILL[raw.id]
      ? {
          furyAttack: {
            name: BIJUU_ACTIVE_SKILL[raw.id]!.name,
            kind: "ativa" as const,
            description: BIJUU_ACTIVE_SKILL[raw.id]!.description,
            code: raw.attackSkillId,
          },
        }
      : {}),
    furyMax: raw.fury.max,
    furyPerAttack: raw.fury.perAttack,
    furyInitial: raw.fury.initial,
    ...(clean(raw.path) ? { source: clean(raw.path) } : {}),
    ...(battle ? { battle } : {}),
    ...(image ? { image } : {}),
    updatedAt: BIJUUS_DATE,
  });
}

/* Pets --------------------------------------------------------------------------------- */

const PETS_DATE = fileDate("pets.json");
const petSlug = slugAllocator();
const petList: Pet[] = [];
for (const raw of petsRaw) {
  const slug = petSlug(raw.name, raw.id);
  const art = petImages.get(raw.id);
  const image = art
    ? await convertImage(art, `pets/${slug}.webp`, `Arte de ${raw.name.trim()}`, {
        maxSize: 320,
        fit: "contain",
      })
    : undefined;
  petList.push({
    gameId: raw.id,
    slug,
    name: raw.name.trim(),
    summary: clean(raw.description)?.match(/^[^.!?]+[.!?]?/)?.[0] ?? "",
    stars: asStars(raw.baseStar),
    description: clean(raw.description) ?? "",
    speed: { min: raw.stats.minSpeed, max: raw.stats.maxSpeed, initialBonus: raw.stats.initialSpeedBonus },
    ...(clean(raw.path) ? { source: clean(raw.path) } : {}),
    ...(image ? { image } : {}),
    updatedAt: PETS_DATE,
  });
}

const promoteLevels = petConfig.levels as PetPromotion["levels"];
const stoneId = String(petConfig.promotionStoneItemId ?? "");
const petPromotion: PetPromotion = {
  requiredStars: Number(petConfig.requiredStar),
  ...(slugByItemId.has(stoneId) ? { stoneItemSlug: slugByItemId.get(stoneId) } : {}),
  maxDamageReduction: Number(petConfig.maxDamageReduction),
  maxBuff: Number(petConfig.maxBuff),
  levels: promoteLevels.map((level) => ({
    level: level.level,
    requiredSpeed: level.requiredSpeed,
    cost: level.cost,
    damageReduction: level.damageReduction,
    precision: level.precision,
    durability: level.durability,
  })),
};

/* Escrita ------------------------------------------------------------------------------ */

const prettierConfig = (await resolveConfig(path.join(OUT, "x.ts"))) ?? {};
async function writeModule(file: string, imports: string, exports: Record<string, [string, unknown]>) {
  const body = Object.entries(exports)
    .map(([name, [type, value]]) => `export const ${name}: ${type} = ${JSON.stringify(value, null, 2)};`)
    .join("\n\n");
  const source = `// Gerado por scripts/import-extracao.ts a partir de extracao/wiki_data. Não edite à mão:\n// rode \`npx tsx scripts/import-extracao.ts\` de novo.\n${imports}\n\n${body}\n`;
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, file), await format(source, { ...prettierConfig, parser: "typescript" }));
}

await writeModule(
  "characters.ts",
  'import type { CatalogCharacter, CatalogPendingCharacter } from "@/types/catalog";',
  {
    catalogCharacters: ["CatalogCharacter[]", catalogCharacters],
    pendingCharacters: ["CatalogPendingCharacter[]", pendingCharacters],
  },
);
await writeModule("equipment.ts", 'import type { Equipment } from "@/types/wiki";', {
  catalogEquipment: ["Equipment[]", equipmentList],
});
await writeModule("items.ts", 'import type { Item } from "@/types/wiki";', {
  catalogItems: ["Item[]", itemList],
});
await writeModule("runes.ts", 'import type { CatalogRune } from "@/types/catalog";', {
  catalogRunes: ["CatalogRune[]", catalogRunes],
});
await writeModule("bijuus.ts", 'import type { Bijuu } from "@/types/wiki";', {
  catalogBijuus: ["Bijuu[]", bijuuList],
});
await writeModule("pets.ts", 'import type { Pet, PetPromotion } from "@/types/wiki";', {
  catalogPets: ["Pet[]", petList],
  petPromotion: ["PetPromotion", petPromotion],
});

// Imagens criadas antes e que não são mais usadas: avisa (não apaga).
const stale = previousManifest.filter((file) => !manifest.has(file));
await writeFile(MANIFEST, `${JSON.stringify([...manifest].sort(), null, 2)}\n`);

/* Resumo ------------------------------------------------------------------------------- */

const newCards = catalogCharacters.filter((character) => !character.wikiSlug);
const missingText = new Set(
  [...catalogCharacters.flatMap((c) => c.jutsus), ...bijuuList.flatMap((b) => b.battle?.jutsus ?? [])]
    .filter((jutsu) => !jutsu.name)
    .map((jutsu) => jutsu.code),
);
console.log(`Personagens: ${characters.length} no catálogo`);
console.log(
  `  cartas: ${catalogCharacters.length} (${catalogCharacters.length - newCards.length} já na wiki, ${newCards.length} novas)`,
);
console.log(
  `  fora: ${BOSS_IDS.size} chefes, ${Object.keys(BIJUU_UNIT_IDS).length} bijuus como unidade, ${pendingCharacters.length} a confirmar`,
);
console.log(
  `  status base que não conferem com a ficha: ${catalogCharacters.filter((c) => c.baseStatsConflict).length}`,
);
console.log(`  códigos de jutsu sem texto: ${missingText.size} (${[...missingText].join(", ")})`);
console.log(`Equipamentos: ${equipmentList.length}`);
console.log(
  `Itens com página: ${itemList.length} (fora: ${bagItems.filter((i) => i.isRune).length} runas, ${linkedFragments.size - handItems.filter((i) => i.gameId && linkedFragments.has(i.gameId)).length} fragmentos na ficha da carta)`,
);
console.log(`Runas: ${catalogRunes.length}`);
console.log(
  `Bijuus: ${bijuuList.length} (${bijuuList.filter((b) => b.battle).length} com atributos em batalha)`,
);
console.log(`Pets: ${petList.length}`);
console.log(`Imagens convertidas: ${manifest.size}`);
if (skippedImages.length)
  console.log(`Imagens mantidas (já existiam e não são do script): ${skippedImages.join(", ")}`);
if (stale.length)
  console.log(`Imagens do script que não são mais usadas (apague à mão se quiser): ${stale.join(", ")}`);
for (const message of warnings) console.warn(`Aviso: ${message}`);
