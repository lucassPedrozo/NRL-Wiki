import type { Card, CardClass, CardSetBonus, CardStarLevel, Jutsu, Stars } from "@/types/wiki";

/*
 * Cartas extraídas do Atlas do jogo (gravação de tela de 13/11/2026).
 * Os status são os do nível 1 de cada estrela, como o Atlas exibe. Textos dos jutsus
 * transcritos da ficha do jogo.
 */

/** Nível máximo por estrela, igual em todas as cartas registradas. */
const LEVEL_CAPS: Record<number, number> = { 2: 10, 3: 30, 4: 60, 5: 100, 6: 160 };
/** Quinto valor da ficha (ícone de ninja), igual em todas as cartas registradas. */
const UNLABELED: Record<number, number> = { 2: 1, 3: 3, 4: 7, 5: 18, 6: 30 };

/** Monta os status de 2★ a 6★ a partir dos pares [ataque, vida]. */
function levels(slug: string, name: string, values: [number, number][]): CardStarLevel[] {
  return values.map(([ataque, vida], index) => {
    const stars = (index + 2) as Stars;
    return {
      stars,
      levelCap: LEVEL_CAPS[stars] ?? 0,
      ataque,
      vida,
      unlabeled: UNLABELED[stars],
      image: {
        src: `/img/cartas/${slug}-${stars}.webp`,
        width: 256,
        height: 320,
        alt: `Arte de ${name} em ${stars} estrelas`,
      },
    };
  });
}

/**
 * Bloco "Adicional do Conjunto". Nas cartas registradas, os valores dependem só da classe.
 */
const SET_BONUSES: Record<CardClass, CardSetBonus[]> = {
  Ataque: [
    { stars: 5, plus: 1, bonus: { ataque: 120 } },
    { stars: 5, plus: 2, bonus: { ataque: 195 } },
    { stars: 5, plus: 3, bonus: { ataque: 320 } },
    { stars: 6, bonus: { ataque: 575 } },
  ],
  Cura: [
    { stars: 5, plus: 1, bonus: { vida: 385 } },
    { stars: 5, plus: 2, bonus: { vida: 625 } },
    { stars: 5, plus: 3, bonus: { ataque: 320 } },
    { stars: 6, bonus: { vida: 1845 } },
  ],
  Equilíbrio: [
    { stars: 5, plus: 1, bonus: { vida: 385 } },
    { stars: 5, plus: 2, bonus: { vida: 625 } },
    { stars: 5, plus: 3, bonus: { ataque: 320 } },
    { stars: 6, bonus: { ataque: 575 } },
  ],
  Defesa: [
    { stars: 5, plus: 1, bonus: { vida: 385 } },
    { stars: 5, plus: 2, bonus: { vida: 625 } },
    { stars: 5, plus: 3, bonus: { vida: 1025 } },
    { stars: 6, bonus: { vida: 1845 } },
  ],
  // Híbrido: só as duas primeiras linhas apareceram nas gravações.
  Híbrido: [
    { stars: 5, plus: 1, bonus: { vida: 385 } },
    { stars: 5, plus: 2, bonus: { ataque: 195 } },
  ],
};

const levelImage = (slug: string, name: string, stars: Stars) => ({
  src: `/img/cartas/${slug}-${stars}.webp`,
  width: 256,
  height: 320,
  alt: `Arte de ${name} em ${stars} estrelas`,
});

interface AtlasCardInput {
  slug: string;
  name: string;
  class: CardClass;
  stars: Stars;
  /** [estrela, ataque, HP] de cada estrela exibida no Atlas. */
  levels: [Stars, number, number][];
  jutsus: Jutsu[];
  obtainedFrom?: string;
  /** A ficha não mostra o bloco "Adicional do Conjunto" (cartas até 4★ e materiais). */
  noSetBonus?: boolean;
  /** A ficha não mostra "Obter caminho": a carta ainda não pode ser obtida. */
  unobtainable?: boolean;
  material?: boolean;
}

/** Monta uma carta registrada no Atlas só nas estrelas em que a gravação a mostra. */
export function atlasCard(input: AtlasCardInput): Card {
  const active = input.jutsus.find((jutsu) => jutsu.kind === "ativa") ?? input.jutsus[1];
  const levels: CardStarLevel[] = input.levels.map(([stars, ataque, vida]) => ({
    stars,
    levelCap: LEVEL_CAPS[stars] ?? 0,
    ataque,
    vida,
    unlabeled: UNLABELED[stars],
    image: levelImage(input.slug, input.name, stars),
  }));
  const top = levels.at(-1)!;
  return {
    slug: input.slug,
    name: input.name,
    summary: input.material
      ? `Carta de material de ${input.stars}★ (${input.class}).`
      : `Carta de ${input.class} de ${input.stars}★${active ? `, com o jutsu ${active.name}` : ""}.`,
    stars: input.stars,
    maxStars: top.stars,
    class: input.class,
    levels,
    jutsus: input.jutsus,
    obtainedFrom: input.obtainedFrom,
    unobtainable: input.unobtainable,
    material: input.material,
    setBonuses: input.noSetBonus ? [] : SET_BONUSES[input.class],
    recommendedEquipment: [],
    mock: false,
    updatedAt: "2026-11-13",
    image: top.image,
  };
}

const kunai: Jutsu = {
  name: "Kunai",
  kind: "comum",
  description: "Lança uma Kunai, acertando o adversário e causando 70% do ataque.",
};
const investidaDireta: Jutsu = {
  name: "Investida Direta",
  kind: "comum",
  description: "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
};
const essencia: Jutsu = {
  name: "Essência",
  kind: "comum",
  description:
    "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
};

interface CardInput {
  slug: string;
  name: string;
  summary: string;
  class: CardClass;
  obtainedFrom: string;
  jutsus: [Jutsu, Jutsu];
  values: [number, number][];
}

function card(input: CardInput): Card {
  return {
    slug: input.slug,
    name: input.name,
    summary: input.summary,
    stars: 2,
    maxStars: 6,
    class: input.class,
    levels: levels(input.slug, input.name, input.values),
    jutsus: input.jutsus,
    obtainedFrom: input.obtainedFrom,
    setBonuses: SET_BONUSES[input.class],
    recommendedEquipment: [],
    mock: false,
    updatedAt: "2026-11-13",
    image: {
      src: `/img/cartas/${input.slug}-6.webp`,
      width: 256,
      height: 320,
      alt: `Arte de ${input.name} em 6 estrelas`,
    },
  };
}

export const cards: Card[] = [
  card({
    slug: "naruto-uzumaki",
    name: "Naruto Uzumaki",
    summary: "Carta de Ataque com Rasengan, que acerta um único alvo à frente.",
    class: "Ataque",
    obtainedFrom: "Jornada dos Garotos",
    jutsus: [
      investidaDireta,
      {
        name: "Rasengan",
        kind: "ativa",
        description:
          "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      },
    ],
    values: [
      [852, 1100],
      [886, 1144],
      [937, 1210],
      [1065, 1375],
      [1278, 1650],
    ],
  }),
  card({
    slug: "sasuke-uchiha",
    name: "Sasuke Uchiha",
    summary: "Carta de Ataque com Fogos Espirais, que atingem a linha de trás inimiga.",
    class: "Ataque",
    obtainedFrom: "Jornada dos Garotos Sábios",
    jutsus: [
      {
        name: "Bola de Fogo",
        kind: "comum",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      },
      {
        name: "Fogos Espirais",
        kind: "ativa",
        description:
          "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando 100% do ataque em cada um.",
      },
    ],
    values: [
      [1001, 1050],
      [1041, 1092],
      [1101, 1155],
      [1251, 1312],
      [1501, 1575],
    ],
  }),
  card({
    slug: "sakura-haruno",
    name: "Sakura Haruno",
    summary: "Carta de Cura com dois jutsus que curam o aliado com menos HP.",
    class: "Cura",
    obtainedFrom: "Jornada das Garotas",
    jutsus: [
      essencia,
      {
        name: "Técnica curativa",
        kind: "ativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      },
    ],
    values: [
      [760, 1420],
      [790, 1476],
      [836, 1562],
      [950, 1775],
      [1140, 2130],
    ],
  }),
  card({
    slug: "ino-yamanaka",
    name: "Ino Yamanaka",
    summary: "Carta de Cura que cura os 3 aliados com menor porcentagem de HP.",
    class: "Cura",
    obtainedFrom: "Jornada das Garotas",
    jutsus: [
      essencia,
      {
        name: "Essência Vital",
        kind: "ativa",
        description:
          "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      },
    ],
    values: [
      [835, 1235],
      [868, 1284],
      [918, 1358],
      [1043, 1543],
      [1252, 1852],
    ],
  }),
  card({
    slug: "shikamaru-nara",
    name: "Shikamaru Nara",
    summary: "Carta de Ataque que prende 3 inimigos com a sombra.",
    class: "Ataque",
    obtainedFrom: "Jornada dos Garotos Sábios",
    jutsus: [
      kunai,
      {
        name: "Kagemane no Jutsu",
        kind: "ativa",
        description:
          "A sombra se estende em lanças e prende 3 inimigos ao mesmo tempo, causando 100% do ataque em cada um.",
      },
    ],
    values: [
      [1024, 925],
      [1064, 961],
      [1126, 1017],
      [1280, 1156],
      [1536, 1387],
    ],
  }),
  card({
    slug: "choji",
    name: "Choji",
    summary: "Carta de Defesa com HP alto e o menor ataque entre as cartas registradas.",
    class: "Defesa",
    obtainedFrom: "Jornada dos Garotos",
    jutsus: [
      investidaDireta,
      {
        name: "Técnica do Tamanho Múltiplo",
        kind: "ativa",
        description:
          "Expande as mãos a um tamanho gigante e golpeia 1 alvo à sua frente, causando 100% do ataque.",
      },
    ],
    values: [
      [252, 2120],
      [262, 2204],
      [277, 2332],
      [315, 2650],
      [378, 3180],
    ],
  }),
  card({
    slug: "lee",
    name: "Lee",
    summary: "Carta de Ataque com Tigre Diurno, o jutsu de maior dano em alvo único (180%).",
    class: "Ataque",
    obtainedFrom: "Jornada dos Garotos",
    jutsus: [
      {
        name: "Folha Explosiva",
        kind: "comum",
        description: "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      },
      {
        name: "Tigre Diurno",
        kind: "ativa",
        description: "Um tigre veloz que acerta 1 alvo à sua frente, causando 180% do ataque.",
      },
    ],
    values: [
      [954, 1052],
      [992, 1094],
      [1049, 1157],
      [1192, 1315],
      [1431, 1578],
    ],
  }),
  card({
    slug: "tenten",
    name: "Tenten",
    summary: "Carta de Equilíbrio com uma explosão que acerta 3 alvos aleatórios.",
    class: "Equilíbrio",
    obtainedFrom: "Jornada das Garotas",
    jutsus: [
      kunai,
      {
        name: "Esfera Espiral",
        kind: "ativa",
        description: "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      },
    ],
    values: [
      [517, 1517],
      [537, 1577],
      [568, 1668],
      [646, 1896],
      [775, 2275],
    ],
  }),
  card({
    slug: "shino-aburame",
    name: "Shino Aburame",
    summary: "Carta de Equilíbrio com insetos que atacam 3 alvos aleatórios.",
    class: "Equilíbrio",
    obtainedFrom: "Jornada dos Garotos Sábios",
    jutsus: [
      kunai,
      {
        name: "Insetos Devastadores",
        kind: "ativa",
        description:
          "Uma explosão de insetos que ataca 3 alvos aleatórios, causando 100% do ataque em cada um.",
      },
    ],
    values: [
      [856, 2241],
      [890, 2330],
      [941, 2465],
      [1070, 2801],
      [1284, 3361],
    ],
  }),
  card({
    slug: "temari",
    name: "Temari",
    summary: "Carta de Ataque com um tornado que atinge todos os inimigos.",
    class: "Ataque",
    obtainedFrom: "Jornada das Garotas",
    jutsus: [
      {
        name: "Rajada de Shurikens",
        kind: "comum",
        description: "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      },
      {
        name: "Tornado Cortante",
        kind: "ativa",
        description:
          "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
      },
    ],
    values: [
      [924, 1153],
      [960, 1199],
      [1016, 1268],
      [1155, 1441],
      [1386, 1729],
    ],
  }),
];
