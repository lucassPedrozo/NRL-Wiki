// Gerado por scripts/import-extracao.ts a partir de extracao/wiki_data. Não edite à mão:
// rode `npx tsx scripts/import-extracao.ts` de novo.
import type { CatalogCharacter, CatalogPendingCharacter } from "@/types/catalog";

export const catalogCharacters: CatalogCharacter[] = [
  {
    gameId: "6000",
    name: "Ino Yamanaka",
    slug: "ino-yamanaka",
    wikiSlug: "ino-yamanaka",
    stars: 2,
    maxStars: 6,
    class: "Cura",
    source: "Jornada das Garotas",
    inSummonPool: true,
    baseStats: {
      vida: 1235,
      ataque: 835,
      defesa: 10,
      velocidade: 1,
      armadura: 25,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6001",
    name: "Tenten",
    slug: "tenten",
    wikiSlug: "tenten",
    stars: 2,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Jornada das Garotas",
    inSummonPool: true,
    baseStats: {
      vida: 1517,
      ataque: 517,
      defesa: 50,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6002",
    name: "Mizuki",
    slug: "mizuki",
    wikiSlug: "mizuki",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja / Jornada 1-10",
    inSummonPool: false,
    baseStats: {
      vida: 1117,
      ataque: 982,
      defesa: 10,
      velocidade: 1,
      armadura: 23,
      penetracao: 45,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_12",
        name: "Lanças de fogo",
        description:
          "Lança bolas de fogo que acertam até {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6003",
    name: "Ninja Anbu",
    slug: "ninja-anbu",
    wikiSlug: "ninja-anbu",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Defesa",
    source: "Avanço ninja / Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 2180,
      ataque: 461,
      defesa: 40,
      velocidade: 1,
      armadura: 72,
      penetracao: 16,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_MeiGata",
        name: "Onda Raivosa",
        description: "Libera uma onda gigante, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6004",
    name: "Izumo Kamizuki",
    slug: "izumo-kamizuki",
    wikiSlug: "izumo-kamizuki",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Defesa",
    source: "Avanço ninja / Jornada caps 1, 3, 5 e 13 / Elite caps 1, 3, 5, 13 e 14",
    inSummonPool: false,
    baseStats: {
      vida: 2251,
      ataque: 485,
      defesa: 40,
      velocidade: 1,
      armadura: 77,
      penetracao: 10,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_OnokiJinton",
        name: "Destruição de Partículas",
        description:
          "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6006",
    name: "Lee",
    slug: "lee",
    wikiSlug: "lee",
    stars: 3,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada dos Garotos",
    inSummonPool: true,
    baseStats: {
      vida: 1052,
      ataque: 954,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Tigre",
        name: "Tigre Diurno",
        description: "Um tigre veloz que acerta 1 alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6007",
    name: "Shino Aburame",
    slug: "shino-aburame",
    wikiSlug: "shino-aburame",
    stars: 2,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Jornada dos Garotos Sábios",
    inSummonPool: true,
    baseStats: {
      vida: 2241,
      ataque: 856,
      defesa: 50,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Shino",
        name: "Insetos Devastadores",
        description:
          "Uma explosão de insetos que ataca {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6008",
    name: "Ibiki",
    slug: "ibiki",
    wikiSlug: "ibiki",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Defesa",
    source: "Avanço ninja / Jornada 3-2, 3-4, 4-1, 6-4 e 16-2 / Elite caps 3, 4, 6 e 16",
    inSummonPool: false,
    baseStats: {
      vida: 2275,
      ataque: 491,
      defesa: 40,
      velocidade: 1,
      armadura: 75,
      penetracao: 13,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6009",
    name: "Zaku Abumi",
    slug: "zaku-abumi",
    wikiSlug: "zaku-abumi",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Equilíbrio",
    source: "Avanço ninja / Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 1486,
      ataque: 791,
      defesa: 12,
      velocidade: 1,
      armadura: 25,
      penetracao: 25,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6010",
    name: "Zetsu Espiral",
    slug: "zetsu-espiral",
    wikiSlug: "zetsu-espiral",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja / Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 1109,
      ataque: 955,
      defesa: 10,
      velocidade: 1,
      armadura: 19,
      penetracao: 48,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_MeiGata",
        name: "Onda Raivosa",
        description: "Libera uma onda gigante, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6011",
    name: "Shiro Zetsu",
    slug: "shiro-zetsu",
    wikiSlug: "shiro-zetsu",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Avanço ninja / Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 1228,
      ataque: 869,
      defesa: 12,
      velocidade: 1,
      armadura: 25,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6012",
    name: "Shikamaru Nara",
    slug: "shikamaru-nara",
    wikiSlug: "shikamaru-nara",
    stars: 2,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada dos Garotos Sábios",
    inSummonPool: true,
    baseStats: {
      vida: 925,
      ataque: 1024,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Shino",
        name: "Insetos Devastadores",
        description:
          "Uma explosão de insetos que ataca {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6013",
    name: "Naruto Uzumaki",
    slug: "naruto-uzumaki",
    wikiSlug: "naruto-uzumaki",
    stars: 2,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada caps 26 / Jornada dos Garotos",
    inSummonPool: true,
    baseStats: {
      vida: 1100,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Rasengan",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6014",
    name: "Sasuke Uchiha",
    slug: "sasuke-uchiha",
    wikiSlug: "sasuke-uchiha",
    stars: 2,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada caps 26 / Jornada dos Garotos Sábios",
    inSummonPool: true,
    baseStats: {
      vida: 1050,
      ataque: 1001,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Sasuke",
        name: "Fogos Espirais",
        description:
          "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6015",
    name: "Sakura Haruno",
    slug: "sakura-haruno",
    wikiSlug: "sakura-haruno",
    stars: 2,
    maxStars: 6,
    class: "Cura",
    source: "Jornada das Garotas",
    inSummonPool: true,
    baseStats: {
      vida: 1420,
      ataque: 760,
      defesa: 30,
      velocidade: 1,
      armadura: 45,
      penetracao: 10,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6016",
    name: "Temari",
    slug: "temari",
    wikiSlug: "temari",
    stars: 2,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada das Garotas",
    inSummonPool: true,
    baseStats: {
      vida: 1153,
      ataque: 924,
      defesa: 50,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_TemariSpecial",
        name: "Tornado Cortante",
        description:
          "Cria um poderoso tornado de vento que atinge todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6018",
    name: "Choji",
    slug: "choji",
    wikiSlug: "choji",
    stars: 2,
    maxStars: 6,
    class: "Defesa",
    source: "Jornada dos Garotos",
    inSummonPool: true,
    baseStats: {
      vida: 2120,
      ataque: 252,
      defesa: 30,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6019",
    name: "Gaara",
    slug: "gaara",
    stars: 3,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Jornada dos Garotos Sábios",
    inSummonPool: true,
    baseStats: {
      vida: 1563,
      ataque: 756,
      defesa: 25,
      velocidade: 1,
      armadura: 30,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Gaara",
        name: "Área do Deserto",
        description: "Uma explosão que acerta o alvo mais próximo, causando {damage} do ataque!",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/gaara-5.webp",
      width: 397,
      height: 400,
      alt: "Arte de Gaara em 5 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6020",
    name: "Hinata",
    slug: "hinata",
    stars: 2,
    maxStars: 6,
    class: "Cura",
    source: "Jornada das Garotas",
    inSummonPool: true,
    baseStats: {
      vida: 1000,
      ataque: 920,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/hinata-4.webp",
      width: 384,
      height: 400,
      alt: "Arte de Hinata em 4 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6021",
    name: "Jirobo",
    slug: "jirobo",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 2002,
      ataque: 253,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/jirobo-3.webp",
      width: 375,
      height: 400,
      alt: "Arte de Jirobo em 3 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3034",
      description: "Fragmento de personagem. Cai na Jornada Elite: 9-1 e 9-5.",
      source: "Elite 9-1 e 9-5",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6022",
    name: "Kiba Inuzuka",
    slug: "kiba-inuzuka",
    stars: 3,
    maxStars: 6,
    class: "Ataque",
    source: "Jornada dos Garotos",
    inSummonPool: true,
    baseStats: {
      vida: 1063,
      ataque: 995,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kiba-inuzuka-4.webp",
      width: 344,
      height: 381,
      alt: "Arte de Kiba Inuzuka em 4 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6023",
    name: "Kidomaru",
    slug: "kidomaru",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1500,
      ataque: 1000,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kidomaru-3.webp",
      width: 393,
      height: 400,
      alt: "Arte de Kidomaru em 3 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3036",
      description: "Fragmento de personagem. Cai na Jornada Elite: 9-2 e 9-6.",
      source: "Elite 9-2 e 9-6",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6024",
    name: "Neji Hyuga",
    slug: "neji-hyuga",
    stars: 3,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Jornada dos Garotos Sábios",
    inSummonPool: true,
    baseStats: {
      vida: 1458,
      ataque: 654,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Neji8Tr",
        name: "Parede de Fogo",
        description:
          "8 Trigramas do clã Hyuga, passados de geração para geração, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/neji-hyuga-5.webp",
      width: 399,
      height: 399,
      alt: "Arte de Neji Hyuga em 5 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6025",
    name: "Guy",
    slug: "guy",
    stars: 4,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1052,
      ataque: 954,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Tigre",
        name: "Tigre Diurno",
        description: "Um tigre veloz que acerta 1 alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/guy-4.webp",
      width: 389,
      height: 400,
      alt: "Arte de Guy em 4 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3038",
      source: "Sintese de cartas / Elite 7-8 / Loja da Sobrevivência",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6026",
    name: "Kabutowari",
    slug: "kabutowari",
    wikiSlug: "kabutowari",
    stars: 4,
    maxStars: 4,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1074,
      ataque: 896,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Kabutowari",
        name: "Kamui",
        description: "Acerta o inimigo com menor HP em outra dimensão, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6027",
    name: "Kiba",
    slug: "kiba",
    wikiSlug: "kiba",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1074,
      ataque: 896,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Kiba7Espada",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6028",
    name: "Chiyo",
    slug: "chiyo",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1542,
      ataque: 564,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Chiyo",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/chiyo-5.webp",
      width: 400,
      height: 400,
      alt: "Arte de Chiyo em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3016",
      description: "Fragmento de personagem. Cai na Jornada Elite: 11-3, 11-7 e 11-9.",
      source: "Elite 11-3, 11-7 e 11-9",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6029",
    name: "Danzo",
    slug: "danzo",
    stars: 4,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 2520,
      ataque: 254,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 10,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_TemariSpecial",
        name: "Tornado Cortante",
        description:
          "Cria um poderoso tornado de vento que atinge todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/danzo-4.webp",
      width: 304,
      height: 400,
      alt: "Arte de Danzo em 4 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6030",
    name: "Haku",
    slug: "haku",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1532,
      ataque: 642,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Frozen",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/haku-5.webp",
      width: 400,
      height: 400,
      alt: "Arte de Haku em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3017",
      description: "Fragmento de personagem. Cai na Jornada Elite: 2-7, 2-10, 20-2 e 20-8.",
      source: "Elite 2-7, 2-10, 20-2 e 20-8",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6031",
    name: "Hidan",
    slug: "hidan",
    stars: 4,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 2050,
      ataque: 352,
      defesa: 20,
      velocidade: 1,
      armadura: 30,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Hidan_Special",
        name: "Preço da Maldição",
        description:
          "Utiliza o sangue do adversário como forma de lançar uma maldição. Causa graves danos a um alvo: {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/hidan-4.webp",
      width: 387,
      height: 382,
      alt: "Arte de Hidan em 4 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3019",
      description: "Fragmento de personagem. Cai na Jornada Elite: 13-5 e 13-10.",
      source: "Elite 13-5 e 13-10",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6032",
    name: "Hiruzen",
    slug: "hiruzen",
    stars: 4,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 2175,
      ataque: 457,
      defesa: 20,
      velocidade: 1,
      armadura: 50,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/hiruzen-5.webp",
      width: 381,
      height: 388,
      alt: "Arte de Hiruzen em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3024",
      source: "Avanço ninja / loja de cartas",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6033",
    name: "Jugo",
    slug: "jugo",
    stars: 4,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 2165,
      ataque: 285,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/jugo-5.webp",
      width: 359,
      height: 400,
      alt: "Arte de Jugo em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3022",
      description: "Fragmento de personagem. Cai na Jornada Elite: 14-2, 14-7, 14-8 e 14-9.",
      source: "Elite 14-2, 14-7, 14-8 e 14-9",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6034",
    name: "Kabuto",
    slug: "kabuto",
    stars: 4,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1275,
      ataque: 840,
      defesa: 12,
      velocidade: 1,
      armadura: 26,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/kabuto-5.webp",
      width: 374,
      height: 398,
      alt: "Arte de Kabuto em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3010",
      description: "Fragmento de personagem. Cai na Jornada Elite: 8-3, 8-8, 8-9 e 8-10.",
      source: "Elite 8-3, 8-8, 8-9 e 8-10",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6035",
    name: "Kakashi",
    slug: "kakashi",
    stars: 4,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1074,
      ataque: 896,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Kakashi",
        name: "Kamui",
        description: "Acerta o inimigo com menor HP em outra dimensão, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kakashi-5.webp",
      width: 397,
      height: 396,
      alt: "Arte de Kakashi em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3008",
      description: "Fragmento de personagem. Cai na Jornada Elite: 3-10, 12-6, 12-7 e 16-5.",
      source: "Elite 3-10, 12-6, 12-7 e 16-5 / Loja do Ranking",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6036",
    name: "Kakuzu",
    slug: "kakuzu",
    stars: 4,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1195,
      ataque: 982,
      defesa: 5,
      velocidade: 1,
      armadura: 20,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kakuzu-5.webp",
      width: 387,
      height: 400,
      alt: "Arte de Kakuzu em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3020",
      description: "Fragmento de personagem. Cai na Jornada Elite: 13-3 e 13-9.",
      source: "Elite 13-3 e 13-9",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6037",
    name: "Kankuro",
    slug: "kankuro",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Jornada dos Garotos",
    inSummonPool: true,
    baseStats: {
      vida: 1840,
      ataque: 556,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Kankuro",
        name: "Marionete",
        description:
          "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha da frente inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kankuro-5.webp",
      width: 378,
      height: 400,
      alt: "Arte de Kankuro em 5 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6038",
    name: "Kimimaro",
    slug: "kimimaro",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1500,
      ataque: 1000,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_BasicKimimaro",
        name: "Estilhaço de Osso",
        description:
          "Um osso é lançado como uma adaga, atingindo o inimigo à sua frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Kimimaro",
        name: "Ossos Devastadores",
        description:
          "Lanças ósseas emergem do chão, perfurando todos os inimigos da linha de trás e causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kimimaro-5.webp",
      width: 391,
      height: 400,
      alt: "Arte de Kimimaro em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3033",
      description: "Fragmento de personagem. Cai na Jornada Elite: 9-9 e 9-10.",
      source: "Elite 9-9 e 9-10",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6039",
    name: "Obito Uchiha",
    slug: "obito-uchiha",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1556,
      ataque: 652,
      defesa: 30,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Kakashi",
        name: "Kamui",
        description: "Acerta o inimigo com menor HP em outra dimensão, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/obito-uchiha-4.webp",
      width: 375,
      height: 399,
      alt: "Arte de Obito Uchiha em 4 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3000",
      description: "Fragmento de personagem. Cai na Jornada Elite, nos capítulos 17, 18, 19, 21 e 23.",
      source: "Elite caps 17, 18, 19, 21, 23 e 25 / Loja do Ranking",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6040",
    name: "Orochimaru",
    slug: "orochimaru",
    stars: 4,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1138,
      ataque: 899,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Orochimaru",
        name: "Caminho da serpente",
        description:
          "Rajada de serpentes que acerta {targets} inimigos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/orochimaru-5.webp",
      width: 375,
      height: 397,
      alt: "Arte de Orochimaru em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3015",
      description: "Fragmento de personagem. Cai na Jornada Elite, nos capítulos 6 e 8.",
      source: "Elite caps 6 e 8",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6041",
    name: "Sakon",
    slug: "sakon",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1500,
      ataque: 1000,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/sakon-5.webp",
      width: 363,
      height: 396,
      alt: "Arte de Sakon em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3035",
      description: "Fragmento de personagem. Cai na Jornada Elite: 9-4 e 9-8.",
      source: "Elite 9-4 e 9-8",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6042",
    name: "Sasori",
    slug: "sasori",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1853,
      ataque: 854,
      defesa: 3,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Kankuro",
        name: "Marionete",
        description:
          "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha da frente inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/sasori-5.webp",
      width: 400,
      height: 400,
      alt: "Arte de Sasori em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3023",
      description: "Fragmento de personagem. Cai na Jornada Elite: 11-2, 11-8 e 11-10.",
      source: "Elite 11-2, 11-8 e 11-10",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6043",
    name: "Shizune",
    slug: "shizune",
    stars: 4,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1030,
      ataque: 895,
      defesa: 6,
      velocidade: 1,
      armadura: 18,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/shizune-5.webp",
      width: 339,
      height: 400,
      alt: "Arte de Shizune em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3012",
      description: "Fragmento de personagem. Cai na Jornada Elite: 8-6.",
      source: "Elite 8-6",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6044",
    name: "Suigetsu",
    slug: "suigetsu",
    wikiSlug: "suigetsu",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1000,
      ataque: 1000,
      defesa: 3,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_WaterTree",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6045",
    name: "Tayuya",
    slug: "tayuya",
    stars: 4,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1200,
      ataque: 860,
      defesa: 10,
      velocidade: 1,
      armadura: 22,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/tayuya-5.webp",
      width: 367,
      height: 398,
      alt: "Arte de Tayuya em 5 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3032",
      description: "Fragmento de personagem. Cai na Jornada Elite: 9-3 e 9-7.",
      source: "Elite 9-3 e 9-7",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6046",
    name: "Tsunade",
    slug: "tsunade",
    stars: 4,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1260,
      ataque: 850,
      defesa: 15,
      velocidade: 1,
      armadura: 28,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    image: {
      src: "/img/cartas/tsunade-4.webp",
      width: 330,
      height: 376,
      alt: "Arte de Tsunade em 4 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3001",
      description: "Fragmento de personagem. Cai na Jornada Elite: 8-2 e 16-3.",
      source: "Elite 8-2 e 16-3",
      synthesis: {
        amount: 10,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6047",
    name: "Anko de Natal",
    slug: "anko-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1117,
      ataque: 1092,
      defesa: 10,
      velocidade: 1,
      armadura: 30,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_AnkoNatal",
        name: "Caminho da serpente",
        description:
          "Rajada de serpentes que acerta {targets} inimigos aleatórios, causando {damage} do ataque e reduzindo o ataque deles em {effectValue} por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/anko-de-natal.webp",
      width: 344,
      height: 400,
      alt: "Arte de Anko de Natal",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6048",
    name: "Asura 6 Braços",
    slug: "asura-6-bracos",
    wikiSlug: "asura-6-bracos",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1052,
      ataque: 951,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Asura",
        name: "Artilharia Celestial dos Seis Caminhos",
        description:
          "Cada impacto carrega o peso da solidão do inimigo: quanto menos alvos restarem, maior é o poder concentrado da explosão. A força não se divide… ela se afia. Mecânica: o dano total, de {damage} do ataque, é dividido igualmente entre todos os inimigos vivos no momento do impacto. Quanto menor o número de inimigos, maior o dano individual causado.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6049",
    name: "Deidara: Explosão Final",
    slug: "deidara-explosao-final",
    wikiSlug: "deidara-explosao-final",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1100,
      ataque: 887,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Deidara",
        name: "Explosão Deidara",
        description:
          "Canaliza a explosão como uma arte, atingindo {targets} alvos aleatórios com {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_DeidaraFinalExplosion",
        name: "Explosão Final",
        description:
          "Ao ser eliminado, move-se ao centro da tela, explodindo os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6050",
    name: "Fū Yamanaka",
    slug: "fu-yamanaka",
    wikiSlug: "fu-yamanaka",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1105,
      ataque: 995,
      defesa: 5,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Foo",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6051",
    name: "Guren",
    slug: "guren",
    wikiSlug: "guren",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1115,
      ataque: 1022,
      defesa: 5,
      velocidade: 1,
      armadura: 40,
      penetracao: 60,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Guren",
        name: "Cristal Devastador",
        description: "Causa uma grande quantidade de dano ao inimigo com menor HP: {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6052",
    name: "Fada de Natal",
    slug: "fada-de-natal",
    wikiSlug: "fada-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Híbrido",
    inSummonPool: false,
    baseStats: {
      vida: 1240,
      ataque: 1024,
      defesa: 25,
      velocidade: 1,
      armadura: 50,
      penetracao: 60,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6053",
    name: "Hanzo Salamandra",
    slug: "hanzo-salamandra",
    wikiSlug: "hanzo-salamandra",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1198,
      ataque: 1012,
      defesa: 40,
      velocidade: 1,
      armadura: 36,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_HanzoPoison",
        name: "Veneno da Salamandra",
        description:
          "Dispara veneno em área, causando {damage} do ataque em todos os inimigos e envenenando os atingidos por {rounds} rodadas: a cada rodada, eles perdem {dot} do dano do golpe.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6054",
    name: "Hinata Mexicana",
    slug: "hinata-mexicana",
    wikiSlug: "hinata-mexicana",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1100,
      ataque: 1012,
      defesa: 12,
      velocidade: 1,
      armadura: 24,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6055",
    name: "Hinata de Natal",
    slug: "hinata-de-natal",
    wikiSlug: "hinata-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1100,
      ataque: 1012,
      defesa: 12,
      velocidade: 1,
      armadura: 26,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6056",
    name: "Ino Perturbação da Mente",
    slug: "ino-perturbacao-da-mente",
    wikiSlug: "ino-perturbacao-da-mente",
    stars: 5,
    maxStars: 6,
    class: "Híbrido",
    inSummonPool: false,
    baseStats: {
      vida: 1080,
      ataque: 940,
      defesa: 8,
      velocidade: 1,
      armadura: 15,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "Action_InoConfusion",
        name: "Confusão da Mente",
        description:
          "Ao acertar o inimigo, causa {damage} do ataque e o deixa confuso por {rounds} rodada, atacando um próprio aliado.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6057",
    name: "Ino de Natal",
    slug: "ino-de-natal",
    wikiSlug: "ino-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1359,
      ataque: 919,
      defesa: 14,
      velocidade: 1,
      armadura: 28,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6058",
    name: "Jiraya, o Héroi",
    slug: "jiraya-o-heroi",
    wikiSlug: "jiraya-o-heroi",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_JirayaHeroi",
        name: "Combustão",
        description:
          "Lança chakra moldado em parede de fogo, acertando todos os inimigos com {damage} do ataque e causando combustão por {rounds} rodadas: a cada rodada, eles perdem {dot} do dano do golpe.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6059",
    name: "Kakashi de Natal",
    slug: "kakashi-de-natal",
    wikiSlug: "kakashi-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1181,
      ataque: 986,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Kakashi",
        name: "Kamui",
        description: "Acerta o inimigo com menor HP em outra dimensão, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6060",
    name: "Kakuzu Reencarnado",
    slug: "kakuzu-reencarnado",
    wikiSlug: "kakuzu-reencarnado",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1110,
      ataque: 1001,
      defesa: 20,
      velocidade: 1,
      armadura: 20,
      penetracao: 80,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_KakuzuEdo",
        name: "Destruidor de Corações",
        description:
          "Mira no inimigo com o menor HP e desfere um golpe destruindo seu coração, causando {damage} do ataque. O alvo eliminado não poderá ser revivido durante toda a partida.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6061",
    name: "Konan Festival Lunar",
    slug: "konan-festival-lunar",
    wikiSlug: "konan-festival-lunar",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1232,
      ataque: 1047,
      defesa: 10,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Konan",
        name: "Asas explosivas de Papel",
        description: "Acerta até 2 alvos em 1 coluna, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6062",
    name: "Lee Embriagado",
    slug: "lee-embriagado",
    wikiSlug: "lee-embriagado",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1056,
      ataque: 1200,
      defesa: 0,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Tigre",
        name: "Tigre Diurno",
        description: "Um tigre veloz que acerta 1 alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6063",
    name: "Mei Gata",
    slug: "mei-gata",
    wikiSlug: "mei-gata",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1023,
      ataque: 995,
      defesa: 10,
      velocidade: 1,
      armadura: 25,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_MeiGata",
        name: "Onda Raivosa",
        description: "Libera uma onda gigante, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6064",
    name: "Nagato de Páscoa",
    slug: "nagato-de-pascoa",
    wikiSlug: "nagato-de-pascoa",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1110,
      ataque: 1001,
      defesa: 20,
      velocidade: 1,
      armadura: 20,
      penetracao: 80,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Nagato",
        name: "Drenagem do Caminho Deva",
        description:
          "Nagato ataca o inimigo à sua frente, causando {damage} do ataque, e converte parte do dano causado em vida. Quanto maior o impacto, mais intensa é a absorção. A dor do inimigo… é a sua salvação. Mecânica: cura {lifesteal} do dano causado ao alvo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6065",
    name: "Sakura de Natal",
    slug: "sakura-de-natal",
    wikiSlug: "sakura-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1562,
      ataque: 836,
      defesa: 6,
      velocidade: 1,
      armadura: 16,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_UtakataCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida em um só toque, curando o aliado com menor HP em {heal} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6066",
    name: "Shikamaru de Natal",
    slug: "shikamaru-de-natal",
    wikiSlug: "shikamaru-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 1595,
      ataque: 937,
      defesa: 14,
      velocidade: 1,
      armadura: 22,
      penetracao: 42,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Investigation",
        name: "Mira Estratégica",
        description:
          "Acerta {targets} alvos aleatórios com {damage} do ataque e reduz em {effectValue} a armadura deles por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6067",
    name: "Temari de Natal",
    slug: "temari-de-natal",
    wikiSlug: "temari-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1268,
      ataque: 1016,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 60,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_TemariSpecial",
        name: "Tornado Cortante",
        description:
          "Cria um poderoso tornado de vento que atinge todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3028",
      source: "Evento de natal",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6068",
    name: "Tenten Brasileira",
    slug: "tenten-brasileira",
    wikiSlug: "tenten-brasileira",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1117,
      ataque: 1117,
      defesa: 50,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6069",
    name: "Yamato da Floresta",
    slug: "yamato-da-floresta",
    wikiSlug: "yamato-da-floresta",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 1351,
      ataque: 797,
      defesa: 5,
      velocidade: 1,
      armadura: 40,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Yamato",
        name: "Enterro Eterno da Árvore",
        description:
          "Faz crescer uma fileira de árvores no chão para atacar os inimigos da frente, causando {damage} do ataque, e sela a fera de caudas para diminuir a fúria dela em {furyDrain}.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3106",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6070",
    name: "Asuma",
    slug: "asuma",
    wikiSlug: "asuma",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1852,
      ataque: 601,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_DragonFuego",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3037",
      source: "Elite 13-2",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6071",
    name: "Deidara",
    slug: "deidara",
    wikiSlug: "deidara",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1152,
      ataque: 840,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Deidara",
        name: "Explosão Deidara",
        description:
          "Canaliza a explosão como uma arte, atingindo {targets} alvos aleatórios com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3031",
      source: "Elite 11-6",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6072",
    name: "Gaara Defesa",
    slug: "gaara-defesa",
    wikiSlug: "gaara-defesa",
    stars: 5,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 1965,
      ataque: 216,
      defesa: 40,
      velocidade: 1,
      armadura: 50,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Gaara_Shield_Action",
        name: "Defesa Absoluta",
        description:
          "Cobre todos os aliados com areia. Cada um fica protegido contra o próximo golpe que sofrer: a areia bloqueia até {effectValue} da vida máxima dele. Se o Gaara critar, bloqueia até {shieldCrit}.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6073",
    name: "Hagoromo",
    slug: "hagoromo",
    wikiSlug: "hagoromo",
    stars: 5,
    maxStars: 6,
    class: "Híbrido",
    inSummonPool: false,
    baseStats: {
      vida: 1540,
      ataque: 854,
      defesa: 25,
      velocidade: 1,
      armadura: 50,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 25,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Hagoromo",
        name: "Esfera da busca da verdade",
        description:
          "Lança esferas de força dos seis caminhos. Atinge aleatoriamente {targets} alvos inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6074",
    name: "Hashirama",
    slug: "hashirama",
    wikiSlug: "hashirama",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1051,
      ataque: 997,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Hashirama",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3014",
      description: "Fragmento de personagem. Cai na Jornada Elite: 6-7 e 6-10.",
      source: "Elite 6-7 e 6-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6075",
    name: "Ino",
    slug: "ino",
    wikiSlug: "ino",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1220,
      ataque: 845,
      defesa: 12,
      velocidade: 1,
      armadura: 25,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6076",
    name: "Itachi Edo",
    slug: "itachi-edo",
    wikiSlug: "itachi-edo",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1020,
      ataque: 972,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_ItachiEdo",
        name: "Amaterasu",
        description:
          "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha de trás inimiga, causando {damage} do ataque em cada inimigo.",
      },
      {
        kind: "ativa",
        code: "Action_ItachiSpecial",
        name: "Izanagi",
        description:
          "Ataca o inimigo com menor HP em uma fenda dimensional, causando {damage} do ataque e reduzindo o ataque do alvo em {effectValue} por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6077",
    name: "Itachi Uchiha",
    slug: "itachi-uchiha",
    wikiSlug: "itachi-uchiha",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1036,
      ataque: 988,
      defesa: 15,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_ItachiEdo",
        name: "Amaterasu",
        description:
          "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha de trás inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3003",
      description: "Fragmento de personagem. Cai na Jornada Elite: 7-7, 7-10, 15-1, 15-3, 15-8 e 15-10.",
      source: "Elite 7-7, 7-10, 15-1, 15-3, 15-8 e 15-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6078",
    name: "Kabuto (Modo Sennin)",
    slug: "kabuto-modo-sennin",
    wikiSlug: "kabuto-modo-sennin",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1450,
      ataque: 740,
      defesa: 35,
      velocidade: 1,
      armadura: 40,
      penetracao: 10,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Revive_",
        name: "Edo Tensei",
        description: "Revive um aliado caído com {revive} da vida, uma vez por batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6079",
    name: "Karin Uzumaki",
    slug: "karin-uzumaki",
    wikiSlug: "karin-uzumaki",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 1015,
      ataque: 905,
      defesa: 8,
      velocidade: 1,
      armadura: 18,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6080",
    name: "Kimimaro Halloween",
    slug: "kimimaro-halloween",
    wikiSlug: "kimimaro-halloween",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1036,
      ataque: 988,
      defesa: 15,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_BasicKimimaro",
        name: "Estilhaço de Osso",
        description:
          "Um osso é lançado como uma adaga, atingindo o inimigo à sua frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Kimimaro",
        name: "Ossos Devastadores",
        description:
          "Lanças ósseas emergem do chão, perfurando todos os inimigos da linha de trás e causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6081",
    name: "Kisame",
    slug: "kisame",
    wikiSlug: "kisame",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1665,
      ataque: 535,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_WaterTree",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3004",
      description: "Fragmento de personagem. Cai na Jornada Elite: 7-6 e 7-10.",
      source: "Elite 7-6 e 7-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6082",
    name: "Konan",
    slug: "konan",
    wikiSlug: "konan",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1120,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Konan",
        name: "Asas explosivas de Papel",
        description: "Acerta até 2 alvos em 1 coluna, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3011",
      description: "Fragmento de personagem. Cai na Jornada Elite: 16-10, 20-4 e 20-10.",
      source: "Elite 16-10, 20-4 e 20-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6083",
    name: "Kushina Uzumaki",
    slug: "kushina-uzumaki",
    wikiSlug: "kushina-uzumaki",
    stars: 5,
    maxStars: 6,
    class: "Híbrido",
    inSummonPool: false,
    baseStats: {
      vida: 1150,
      ataque: 899,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "Action_Kushina",
        name: "Correntes Ardentes",
        description:
          "Atordoa o inimigo à sua frente, causando {damage} do ataque; se ele já estiver sob o stun da Bijuu, prolonga a duração em +1 rodada.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6084",
    name: "Madara Uchiha",
    slug: "madara-uchiha",
    wikiSlug: "madara-uchiha",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1056,
      ataque: 989,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3030",
      source: "Elite caps 22, 23, 24 e 25 / Loja do Ranking",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6085",
    name: "Mei Terumi",
    slug: "mei-terumi",
    wikiSlug: "mei-terumi",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1023,
      ataque: 895,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6086",
    name: "Mifune",
    slug: "mifune",
    wikiSlug: "mifune",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1052,
      ataque: 1264,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_BasicMifune",
        name: "Corte Samurai",
        description: "Corte honrado que acerta o alvo com menor HP, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "NewMifuneSkill",
        name: "Lámina afiada",
        description: "Dispara um corte afiado no alvo com menor HP, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6087",
    name: "Minato Hiraishin",
    slug: "minato-hiraishin",
    wikiSlug: "minato-hiraishin",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1252,
      ataque: 1095,
      defesa: 10,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "New_MinatoActionData",
        name: "Técnica Hiraishin",
        description:
          "Ataca o alvo com menor HP, devastando-o com seu Rasengan Dimensional e causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6088",
    name: "Naruto Bijuu",
    slug: "naruto-bijuu",
    wikiSlug: "naruto-bijuu",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 1453,
      ataque: 755,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_NarutoBijuu",
        name: "Bijuu Dama",
        description:
          "Acerta até 2 alvos em 1 coluna com {damage} do ataque, aumentando em {fury} a fúria da Bijuu aliada.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6089",
    name: "Pain",
    slug: "pain",
    wikiSlug: "pain",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1050,
      ataque: 1023,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 45,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3005",
      description: "Fragmento de personagem. Cai na Jornada Elite: 16-1, 16-8, 16-9 e 16-10.",
      source: "Elite 16-1, 16-8, 16-9 e 16-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6090",
    name: "Raikage",
    slug: "raikage",
    wikiSlug: "raikage",
    stars: 5,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 1865,
      ataque: 285,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6091",
    name: "Roshi",
    slug: "roshi",
    wikiSlug: "roshi",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1025,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3009",
      source: "Elite 21-2, 21-6 e 21-9 / Loja da Sobrevivência",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6092",
    name: "Sakura Cangaceira",
    slug: "sakura-cangaceira",
    wikiSlug: "sakura-cangaceira",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1562,
      ataque: 836,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "MariaBonitaShot",
        name: "Flor do Sertão",
        description:
          "Um disparo ao céu faz brotar energia vital que cura todos os companheiros em {heal} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3027",
      source: "Evento julino",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6093",
    name: "Sasuke Cangaceiro",
    slug: "sasuke-cangaceiro",
    wikiSlug: "sasuke-cangaceiro",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1155,
      ataque: 1101,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_SasukeC",
        name: "Arco de Indra",
        description:
          "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3025",
      source: "Evento julino",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6094",
    name: "Sasuke Feiticeiro",
    slug: "sasuke-feiticeiro",
    wikiSlug: "sasuke-feiticeiro",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1155,
      ataque: 1101,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_SusanooArrow",
        name: "Arco de Indra",
        description:
          "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3026",
      source: "Evento halloween",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6096",
    name: "Shikamaru (Investigação)",
    slug: "shikamaru-investigacao",
    wikiSlug: "shikamaru-investigacao",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 1450,
      ataque: 852,
      defesa: 12,
      velocidade: 1,
      armadura: 20,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Investigation",
        name: "Mira Estratégica",
        description:
          "Acerta {targets} alvos aleatórios com {damage} do ataque e reduz em {effectValue} a armadura deles por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6097",
    name: "Tobirama Senju",
    slug: "tobirama-senju",
    wikiSlug: "tobirama-senju",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1452,
      ataque: 754,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tobirama",
        name: "Dragão de Água",
        description:
          "O Dragão de Água é disparado com precisão letal, atingindo {targets} inimigos aleatórios com {damage} do ataque, cortante e veloz como uma lâmina d’água.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6098",
    name: "Tsunade Byakugou",
    slug: "tsunade-byakugou",
    wikiSlug: "tsunade-byakugou",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1240,
      ataque: 820,
      defesa: 15,
      velocidade: 1,
      armadura: 30,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "Tsunade_Byakugou_Action",
        name: "Byakugou Katsuyu",
        description:
          "Invoca Katsuyu para compartilhar seu poder regenerativo, curando os {targets} aliados com menor HP em {heal} do ataque, eliminando Queimadura e Veneno deles e deixando-os imunes por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6099",
    name: "Utakata",
    slug: "utakata",
    wikiSlug: "utakata",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: true,
    baseStats: {
      vida: 985,
      ataque: 940,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_UtakataCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida em um só toque, curando o aliado com menor HP em {heal} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6100",
    name: "Zabuza",
    slug: "zabuza",
    wikiSlug: "zabuza",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: true,
    baseStats: {
      vida: 1156,
      ataque: 845,
      defesa: 0,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_WaterTree",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3013",
      description: "Fragmento de personagem. Cai na Jornada Elite, nos capítulos 2, 18, 19 e 20.",
      source: "Elite caps 2, 18, 19 e 20",
      synthesis: {
        amount: 80,
        silver: 5000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6101",
    name: "Jiraya Sábio",
    slug: "jiraya-sabio",
    wikiSlug: "jiraya-sabio",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: true,
    baseStats: {
      vida: 1415,
      ataque: 845,
      defesa: 20,
      velocidade: 1,
      armadura: 25,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6102",
    name: "Torune Aburame",
    slug: "torune-aburame",
    wikiSlug: "torune-aburame",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 945,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "Action_Shino",
        name: "Insetos Devastadores",
        description:
          "Uma explosão de insetos que ataca {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3006",
      source: "Elite 18-5, 18-9 e 18-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6115",
    name: "Orochimaru Akatsuki",
    slug: "orochimaru-akatsuki",
    wikiSlug: "orochimaru-akatsuki",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja especial",
    inSummonPool: false,
    baseStats: {
      vida: 1252,
      ataque: 1095,
      defesa: 10,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ScreenEffect_",
        name: "Serpent Venom",
        description:
          "Envenena o alvo com menor HP, causando {damage} do ataque e impedindo qualquer recuperação de HP por {rounds} turno.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6116",
    name: "Udon",
    slug: "udon",
    wikiSlug: "udon",
    stars: 2,
    maxStars: 2,
    class: "Ataque",
    source: "Avanço ninja / loja de cartas / Jornada 3-5 / Elite caps 1 e 3",
    inSummonPool: true,
    baseStats: {
      vida: 2000,
      ataque: 1000,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Sasuke",
        name: "Fogos Espirais",
        description:
          "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6117",
    name: "Hayate Gekko",
    slug: "hayate-gekko",
    wikiSlug: "hayate-gekko",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1006,
      ataque: 1020,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6118",
    name: "Kotetsu Hagane",
    slug: "kotetsu-hagane",
    wikiSlug: "kotetsu-hagane",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja / Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 1095,
      ataque: 1048,
      defesa: 10,
      velocidade: 1,
      armadura: 19,
      penetracao: 51,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Sasuke",
        name: "Fogos Espirais",
        description:
          "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6119",
    name: "Moegi",
    slug: "moegi",
    wikiSlug: "moegi",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Avanço ninja / loja de cartas / Jornada 3-3 e 3-5 / Elite caps 1 e 3",
    inSummonPool: true,
    baseStats: {
      vida: 1400,
      ataque: 770,
      defesa: 25,
      velocidade: 1,
      armadura: 35,
      penetracao: 10,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6120",
    name: "Onoki",
    slug: "onoki",
    wikiSlug: "onoki",
    stars: 5,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: true,
    baseStats: {
      vida: 1865,
      ataque: 285,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3104",
      source: "Elite 17-6",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6121",
    name: "Certificado de Nivel",
    slug: "certificado-de-nivel",
    wikiSlug: "certificado-de-nivel",
    stars: 5,
    maxStars: 5,
    class: "Defesa",
    source: "Loja do Desafio/Extração de cartas da loja",
    inSummonPool: true,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3007",
      itemSlug: "certificado-de-nivel",
      description: "Fragmento de personagem. Cai na Jornada Elite: 2-10, 6-10, 14-10, 15-10, 16-9 e 17-10.",
      source:
        "Missão 16-10 e loja / Jornada 1-10, 5-10, 10-10, 15-10 e 20-10 / Elite 2-10, 6-10, 14-10, 15-10, 16-9 e 17-10 / Loja do Ranking",
      synthesis: {
        amount: 80,
        silver: 1000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6122",
    name: "Sushi Lendário",
    slug: "sushi-lendario",
    wikiSlug: "sushi-lendario",
    stars: 6,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6123",
    name: "Sapo Lendário",
    slug: "sapo-lendario",
    wikiSlug: "sapo-lendario",
    stars: 6,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja de eventos",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_ChoroDeusTrovao",
        name: "Choro do Deus do Trovão",
        description: "Produz um raio, atingindo todos os alvos da primeira fila com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6124",
    name: "Shisui Uchiha",
    slug: "shisui-uchiha",
    wikiSlug: "shisui-uchiha",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja especial",
    inSummonPool: false,
    baseStats: {
      vida: 910,
      ataque: 901,
      defesa: 20,
      velocidade: 1,
      armadura: 20,
      penetracao: 80,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_ShisuiBasic",
        name: "Corte Instantâneo",
        description:
          "Avança em alta velocidade e desfere um golpe preciso com sua espada, causando {damage} do ataque a um único inimigo.",
      },
      {
        kind: "ativa",
        code: "Action_ShisuiSpecial",
        name: "Kotoamatsukami",
        description:
          "Invade silenciosamente a mente de todos os inimigos, causando {damage} do ataque e tornando sua percepção completamente distorcida. Durante {rounds} turnos, o inimigo causa {effectValue} menos dano, perde {effectValue} de precisão e tem {effectValueB} de chance de atacar um aliado a cada ação. O efeito ignora imunidades comuns a controle, mas não pode ser reaplicado enquanto estiver ativo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6126",
    name: "Konohamaru",
    slug: "konohamaru",
    wikiSlug: "konohamaru",
    stars: 2,
    maxStars: 2,
    class: "Ataque",
    source: "Avanço ninja / loja de cartas / Jornada 3-3, 3-5, 3-6 e 16-4 / Elite caps 1, 3 e 16",
    inSummonPool: false,
    baseStats: {
      vida: 2000,
      ataque: 756,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Rasengan",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6127",
    name: "Ebisu",
    slug: "ebisu",
    wikiSlug: "ebisu",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Equilíbrio",
    source: "Avanço ninja / loja de cartas / Jornada caps 3, 5, 6 e 8 / Elite caps 3, 5 e 8",
    inSummonPool: false,
    baseStats: {
      vida: 1504,
      ataque: 766,
      defesa: 12,
      velocidade: 1,
      armadura: 20,
      penetracao: 34,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_SuigetsuSpecial",
        name: "Projetil presa de Água",
        description:
          "Uma tromba de água em forma de presa se forma sob os pés dos inimigos, atravessando todos os inimigos da última fila e causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6130",
    name: "Gamahiro",
    slug: "gamahiro",
    stars: 3,
    maxStars: 6,
    class: "Equilíbrio",
    inSummonPool: false,
    baseStats: {
      vida: 1563,
      ataque: 784,
      defesa: 12,
      velocidade: 1,
      armadura: 25,
      penetracao: 29,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/gamahiro.webp",
      width: 388,
      height: 389,
      alt: "Arte de Gamahiro",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6131",
    name: "Temari Argentina",
    slug: "temari-argentina",
    wikiSlug: "temari-argentina",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1268,
      ataque: 1016,
      defesa: 50,
      velocidade: 1,
      armadura: 15,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_TemariSpecial",
        name: "Tornado Cortante",
        description:
          "Cria um poderoso tornado de vento que atinge todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6132",
    name: "Nuibari",
    slug: "nuibari",
    wikiSlug: "nuibari",
    stars: 4,
    maxStars: 4,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1074,
      ataque: 896,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_BasicMifune",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6133",
    name: "Zōri",
    slug: "zori",
    wikiSlug: "zori",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Jornada caps 2",
    inSummonPool: false,
    baseStats: {
      vida: 1204,
      ataque: 846,
      defesa: 12,
      velocidade: 1,
      armadura: 35,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "colar-ninja",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_TreeHealCure",
        name: "Essência Vital",
        description:
          "Concentra o poder da vida nos {targets} aliados com menor porcentagem de HP, curando {heal} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6134",
    name: "Waraji",
    slug: "waraji",
    wikiSlug: "waraji",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Jornada 2-2, 2-3, 2-4, 2-6 e 2-8 / Elite caps 2",
    inSummonPool: false,
    baseStats: {
      vida: 1100,
      ataque: 1045,
      defesa: 10,
      velocidade: 1,
      armadura: 16,
      penetracao: 45,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6135",
    name: "Fūjin e Raijin",
    slug: "fujin-e-raijin",
    wikiSlug: "fujin-e-raijin",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2181,
      ataque: 497,
      defesa: 40,
      velocidade: 1,
      armadura: 72,
      penetracao: 11,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6137",
    name: "Madara 6 caminhos",
    slug: "madara-6-caminhos",
    wikiSlug: "madara-6-caminhos",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Torre Ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_MadaraTsukyomi",
        name: "Olho da Lua",
        description:
          "Libera um olho lunar que causa {damage} do ataque nos inimigos em seu raio, absorvendo seu chakra.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3042",
      source: "Desafio Kaguya",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6138",
    name: "Obito 6 caminhos",
    slug: "obito-6-caminhos",
    wikiSlug: "obito-6-caminhos",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Desafio Kaguya",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Kakashi",
        name: "Kamui",
        description: "Acerta o inimigo com menor HP em outra dimensão, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3041",
      source: "Desafio Kaguya",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6139",
    name: "Kaguya Ōtsutsuki",
    slug: "kaguya-otsutsuki",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Desafio Kaguya",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_KaguyaChuvaNegra",
        name: "Chuva de Hastes Negras",
        description:
          "Um Sharingan desperta sobre o ator e faz chover hastes negras que cravam todos os inimigos, causando {damage} do ataque e reduzindo o dano deles em {effectValue} e a durabilidade em {effectValue2} por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/kaguya-otsutsuki.webp",
      width: 387,
      height: 372,
      alt: "Arte de Kaguya Ōtsutsuki",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6140",
    name: "Suigetsu Hidrificação",
    slug: "suigetsu-hidrificacao",
    wikiSlug: "suigetsu-hidrificacao",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Fragmentos da loja Dojo Supremo",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_SuigetsuSpecial",
        name: "Projetil presa de Água",
        description:
          "Uma tromba de água em forma de presa se forma sob os pés dos inimigos, atravessando todos os inimigos da última fila e causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3044",
      source: "Loja do Dojo",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6141",
    name: "Naruto Modo Kurama",
    slug: "naruto-modo-kurama",
    wikiSlug: "naruto-modo-kurama",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja Especial",
    inSummonPool: false,
    baseStats: {
      vida: 1160,
      ataque: 1044,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_NarutoSennin",
        name: "Rasenshuriken da Kyubi",
        description:
          "A energia natural se concentra em sua mão, causando {damage} do ataque. O Rasenshuriken dilacera todos os inimigos, e o manto de chakra reduz em {damageReduction} o dano que os aliados recebem e aumenta em {healingTaken} a cura neles, por {protectionRounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6142",
    name: "Yugito",
    slug: "yugito",
    wikiSlug: "yugito",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_12",
        name: "Lanças de fogo",
        description:
          "Lança bolas de fogo que acertam até {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3078",
      source: "Elite 21-1 / Loja do Reino Fantasma",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6143",
    name: "Yagura Karatachi",
    slug: "yagura-karatachi",
    wikiSlug: "yagura-karatachi",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_MeiGata",
        name: "Onda Raivosa",
        description: "Libera uma onda gigante, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3082",
      source: "Elite 21-4 / Loja do Reino Fantasma",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6144",
    name: "Mū",
    slug: "mu",
    wikiSlug: "mu",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_OnokiJinton",
        name: "Destruição de Partículas",
        description:
          "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3080",
      source: "Elite 22-2 / Loja da Sobrevivência",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6145",
    name: "Han",
    slug: "han",
    wikiSlug: "han",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_OnokiJinton",
        name: "Destruição de Partículas",
        description:
          "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3077",
      source: "Elite 21-3 / Loja do Dojo",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6146",
    name: "Gengetsu Hōzuki",
    slug: "gengetsu-hozuki",
    wikiSlug: "gengetsu-hozuki",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3083",
      source: "Elite 22-6 / Loja do Reino Fantasma",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6147",
    name: "Fū",
    slug: "fu",
    wikiSlug: "fu",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3079",
      source: "Elite 21-7",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6148",
    name: "Raikage A",
    slug: "raikage-a",
    wikiSlug: "raikage-a",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_KillerRaikage",
        name: "Lariat Relâmpago",
        description:
          "Arranca na velocidade do raio, freia junto do alvo e o atravessa com o lariat, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3081",
      source: "Elite 17-2 / Loja do Ranking",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6149",
    name: "Dosu Kinuta",
    slug: "dosu-kinuta",
    wikiSlug: "dosu-kinuta",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Defesa",
    source: "Jornada vários capítulos",
    inSummonPool: false,
    baseStats: {
      vida: 2166,
      ataque: 508,
      defesa: 40,
      velocidade: 1,
      armadura: 79,
      penetracao: 14,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6150",
    name: "Zetsu",
    slug: "zetsu",
    wikiSlug: "zetsu",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja e Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1050,
      ataque: 915,
      defesa: 8,
      velocidade: 1,
      armadura: 20,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3088",
      source: "Elite 23-1, 25-1, 25-2 e 25-10 / Loja do Reino Fantasma",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6151",
    name: "Indra",
    slug: "indra",
    wikiSlug: "indra",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Avanço ninja / loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1050,
      ataque: 1001,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens-de-precisao",
      armadura: "camiseta-uchiha",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_12",
        name: "Lanças de fogo",
        description:
          "Lança bolas de fogo que acertam até {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3084",
      source: "Elite 24-9",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6152",
    name: "Ashura",
    slug: "ashura",
    wikiSlug: "ashura",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Avanço ninja / loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1250,
      ataque: 895,
      defesa: 5,
      velocidade: 1,
      armadura: 30,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens-de-precisao",
      armadura: "camiseta-uchiha",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "DashDirectStrike_Rasengan",
        name: "Rasengan",
        description:
          "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3085",
      source: "Elite 24-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6153",
    name: "Meizu",
    slug: "meizu",
    wikiSlug: "meizu",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Equilíbrio",
    source: "Jornada caps 2 e 20 / Elite caps 2, 21, 22, 23 e 24",
    inSummonPool: false,
    baseStats: {
      vida: 1503,
      ataque: 779,
      defesa: 12,
      velocidade: 1,
      armadura: 20,
      penetracao: 29,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6154",
    name: "Aoba Yamashiro",
    slug: "aoba-yamashiro",
    wikiSlug: "aoba-yamashiro",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Jornada caps 7 e 16 / Elite caps 7, 16 e 17",
    inSummonPool: false,
    baseStats: {
      vida: 1212,
      ataque: 820,
      defesa: 12,
      velocidade: 1,
      armadura: 33,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6155",
    name: "Raidō Namiashi",
    slug: "raido-namiashi",
    wikiSlug: "raido-namiashi",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Jornada caps 5, 6, 7 e 11",
    inSummonPool: false,
    baseStats: {
      vida: 1131,
      ataque: 988,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 51,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6156",
    name: "Genma Shiranui",
    slug: "genma-shiranui",
    wikiSlug: "genma-shiranui",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja / Jornada caps 6, 7, 11 e 16 / Elite caps 7, 11, 12, 15, 16 e 17",
    inSummonPool: false,
    baseStats: {
      vida: 1139,
      ataque: 1041,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 45,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.1,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_12",
        name: "Lanças de fogo",
        description:
          "Lança bolas de fogo que acertam até {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6157",
    name: "Sushi",
    slug: "sushi",
    wikiSlug: "sushi",
    stars: 5,
    maxStars: 5,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3089",
      source: "Elite 3-7",
      synthesis: {
        amount: 10,
        silver: 100,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6158",
    name: "Minato Namikaze",
    slug: "minato-namikaze",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1542,
      ataque: 652,
      defesa: 10,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "DashDirectStrike_Rasengan",
        name: "Rasengan",
        description:
          "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/minato-namikaze-4.webp",
      width: 400,
      height: 400,
      alt: "Arte de Minato Namikaze em 4 estrelas",
      fit: "contain",
    },
    fragment: {
      gameId: "3086",
      source: "Elite 24-3",
      synthesis: {
        amount: 10,
        silver: 100,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6159",
    name: "Jovem Naruto",
    slug: "jovem-naruto",
    wikiSlug: "jovem-naruto",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1452,
      ataque: 845,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "DashDirectStrike_Rasengan",
        name: "Rasengan",
        description:
          "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6160",
    name: "Jovem Yahiko",
    slug: "jovem-yahiko",
    wikiSlug: "jovem-yahiko",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1105,
      ataque: 995,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6161",
    name: "Jovem Konan",
    slug: "jovem-konan",
    wikiSlug: "jovem-konan",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1105,
      ataque: 995,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_Konan",
        name: "Asas explosivas de Papel",
        description: "Acerta até 2 alvos em 1 coluna, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6162",
    name: "Jovem Orochimaru",
    slug: "jovem-orochimaru",
    wikiSlug: "jovem-orochimaru",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1105,
      ataque: 995,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "ActionData_ScreenEffect_",
        name: "Serpent Venom",
        description:
          "Envenena o alvo com menor HP, causando {damage} do ataque e impedindo qualquer recuperação de HP por {rounds} turno.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6163",
    name: "Itachi Halloween",
    slug: "itachi-halloween",
    wikiSlug: "itachi-halloween",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Evento Halloween",
    inSummonPool: false,
    baseStats: {
      vida: 1140,
      ataque: 1087,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_ItachiSpecial",
        name: "Izanagi",
        description:
          "Ataca o inimigo com menor HP em uma fenda dimensional, causando {damage} do ataque e reduzindo o ataque do alvo em {effectValue} por {rounds} rodadas.",
      },
      {
        kind: "ativa",
        code: "Action_ItachiEdo",
        name: "Amaterasu",
        description:
          "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha de trás inimiga, causando {damage} do ataque em cada inimigo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6164",
    name: "Sakura Halloween",
    slug: "sakura-halloween",
    wikiSlug: "sakura-halloween",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    source: "Evento Halloween",
    inSummonPool: false,
    baseStats: {
      vida: 1562,
      ataque: 836,
      defesa: 12,
      velocidade: 1,
      armadura: 25,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    baseStatsConflict: true,
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3109",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6165",
    name: "Tenten Halloween",
    slug: "tenten-halloween",
    wikiSlug: "tenten-halloween",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Evento Halloween",
    inSummonPool: false,
    baseStats: {
      vida: 1105,
      ataque: 995,
      defesa: 10,
      velocidade: 1,
      armadura: 20,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens-de-precisao",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6166",
    name: "Kisame Samehada",
    slug: "kisame-samehada",
    wikiSlug: "kisame-samehada",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Pack de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1452,
      ataque: 845,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.55,
      danoCritico: 2.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_KisameSamehada",
        name: "Prisão de Água: Dança do Tubarão",
        description:
          "Kisame se funde à Samehada e ataca {targets} inimigos aleatórios, causando {damage} do ataque e reduzindo em {effectValue} a cura recebida deles por {rounds2} rodadas. Cada alvo tem {chance} de chance de ficar preso numa prisão de água e se afogar, perdendo {dot} do dano do golpe por rodada durante {rounds} rodadas. A Samehada drena {lifesteal} do dano causado em quem ficar preso e cura o Kisame.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3105",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6167",
    name: "Estátua de Sapo Dourado",
    slug: "estatua-de-sapo-dourado",
    wikiSlug: "estatua-de-sapo-dourado",
    stars: 5,
    maxStars: 5,
    class: "Equilíbrio",
    source: "Evento de trocas",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens-de-precisao",
      armadura: "camiseta",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6168",
    name: "Estátua de Sapo Comum",
    slug: "estatua-de-sapo-comum",
    wikiSlug: "estatua-de-sapo-comum",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Equilíbrio",
    source: "Evento de trocas",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens-de-precisao",
      armadura: "capa-de-armadura",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6169",
    name: "Niguiri",
    slug: "niguiri",
    wikiSlug: "niguiri",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Equilíbrio",
    source: "Evento de trocas",
    inSummonPool: false,
    baseStats: {
      vida: 300,
      ataque: 100,
      defesa: 0,
      velocidade: 1,
      armadura: 0,
      penetracao: 0,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "manual-de-praticas-ninjas",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6170",
    name: "Iruka",
    slug: "iruka",
    wikiSlug: "iruka",
    stars: 3,
    maxStars: 3,
    class: "Ataque",
    source: "Avanço ninja / loja de cartas / Jornada 3-4, 3-6 e 3-7",
    inSummonPool: false,
    baseStats: {
      vida: 1132,
      ataque: 1004,
      defesa: 10,
      velocidade: 1,
      armadura: 21,
      penetracao: 54,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6171",
    name: "Susano",
    slug: "susano",
    wikiSlug: "susano",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja especial",
    inSummonPool: false,
    baseStats: {
      vida: 1110,
      ataque: 1001,
      defesa: 20,
      velocidade: 1,
      armadura: 20,
      penetracao: 80,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_SusanooArrow",
        name: "Arco de Indra",
        description:
          "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6184",
    name: "Killer Bee",
    slug: "killer-bee",
    stars: 4,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Avanço ninja / loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1865,
      ataque: 785,
      defesa: 40,
      velocidade: 1,
      armadura: 15,
      penetracao: 20,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_KillerRaikage",
        name: "Lariat Relâmpago",
        description:
          "Arranca na velocidade do raio, freia junto do alvo e o atravessa com o lariat, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/killer-bee-4.webp",
      width: 400,
      height: 398,
      alt: "Arte de Killer Bee em 4 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6185",
    name: "Tsume Inuzuka",
    slug: "tsume-inuzuka",
    wikiSlug: "tsume-inuzuka",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    source: "Loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1063,
      ataque: 995,
      defesa: 20,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3102",
      source: "Loja do Dojo",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6186",
    name: "Shigure",
    slug: "shigure",
    wikiSlug: "shigure",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja / Jornada caps 17 / Elite caps 17 e 18",
    inSummonPool: false,
    baseStats: {
      vida: 1040,
      ataque: 986,
      defesa: 10,
      velocidade: 1,
      armadura: 17,
      penetracao: 46,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6187",
    name: "Midare",
    slug: "midare",
    wikiSlug: "midare",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1222,
      ataque: 860,
      defesa: 12,
      velocidade: 1,
      armadura: 34,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6188",
    name: "Abóbora Hidan",
    slug: "abobora-hidan",
    wikiSlug: "abobora-hidan",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Evento Halloween",
    inSummonPool: false,
    baseStats: {
      vida: 1500,
      ataque: 852,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Nagato",
        name: "Drenagem do Caminho Deva",
        description:
          "Nagato ataca o inimigo à sua frente, causando {damage} do ataque, e converte parte do dano causado em vida. Quanto maior o impacto, mais intensa é a absorção. A dor do inimigo… é a sua salvação. Mecânica: cura {lifesteal} do dano causado ao alvo.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6189",
    name: "Darui",
    slug: "darui",
    wikiSlug: "darui",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Equilíbrio",
    source: "Avanço ninja / loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 1437,
      ataque: 792,
      defesa: 12,
      velocidade: 1,
      armadura: 21,
      penetracao: 30,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ChoroDeusTrovao",
        name: "Choro do Deus do Trovão",
        description: "Produz um raio, atingindo todos os alvos da primeira fila com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6190",
    name: "Maki",
    slug: "maki",
    wikiSlug: "maki",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Avanço ninja / Jornada 11-3 e 11-5 / Elite 11-1, 11-4, 11-5 e 11-6",
    inSummonPool: false,
    baseStats: {
      vida: 1246,
      ataque: 846,
      defesa: 12,
      velocidade: 1,
      armadura: 30,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6191",
    name: "Yoroi",
    slug: "yoroi",
    wikiSlug: "yoroi",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Equilíbrio",
    source: "Jornada 4-5, 5-1, 5-2 e 6-1",
    inSummonPool: false,
    baseStats: {
      vida: 1525,
      ataque: 787,
      defesa: 12,
      velocidade: 1,
      armadura: 24,
      penetracao: 34,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tobirama",
        name: "Dragão de Água",
        description:
          "O Dragão de Água é disparado com precisão letal, atingindo {targets} inimigos aleatórios com {damage} do ataque, cortante e veloz como uma lâmina d’água.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6192",
    name: "Baki",
    slug: "baki",
    wikiSlug: "baki",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Defesa",
    source: "Jornada 5-8 e 6-2",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6193",
    name: "Toneri Ōtsutsuki",
    slug: "toneri-otsutsuki",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1350,
      ataque: 900,
      defesa: 10,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "bolsa-de-perna",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_ToneriLunarSlash",
        name: "Corte de Chakra Lunar",
        description:
          "Lança uma lua crescente de chakra contra um inimigo, causando {damage} do ataque e reduzindo a fúria da fera de caudas inimiga em {furyDrain}.",
      },
      {
        kind: "ativa",
        code: "ActionData_ToneriMoonCut",
        name: "Corte Lunar do Tenseigan",
        description:
          "Corta a Lua com o poder do Tenseigan e faz seus fragmentos caírem sobre até 5 inimigos, causando {damage} do ataque, com {chance} de chance de impedir a recuperação de HP do alvo por {rounds} rodada.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/toneri-otsutsuki.webp",
      width: 377,
      height: 400,
      alt: "Arte de Toneri Ōtsutsuki",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6195",
    name: "Hashirama Sennin",
    slug: "hashirama-sennin",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1300,
      ataque: 960,
      defesa: 10,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_HashiramaWoodFist",
        name: "Dragão de Madeira",
        description:
          "Invoca o Dragão de Madeira, que irrompe do chão e morde um inimigo, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_HashiramaThousandHands",
        name: "Buda de Mil Mãos",
        description:
          "Invoca o Buda de Mil Mãos atrás do time e lança os braços de madeira contra todos os inimigos, causando {damage} do ataque. Hashirama cura todos os aliados em {heal} do ataque, e as mãos do Buda protegem o time, reduzindo em {damageReduction} o dano que os aliados recebem por {protectionRounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/hashirama-sennin.webp",
      width: 393,
      height: 391,
      alt: "Arte de Hashirama Sennin",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6196",
    name: "Kurama Naruto",
    slug: "kurama-naruto",
    wikiSlug: "kurama-naruto",
    stars: 5,
    maxStars: 6,
    class: "Equilíbrio",
    source: "Loja especial",
    inSummonPool: false,
    baseStats: {
      vida: 1410,
      ataque: 801,
      defesa: 20,
      velocidade: 1,
      armadura: 25,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "camiseta",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Juubi",
        name: "Bijuudama",
        description:
          "Concentra uma esfera de chakra e a arremessa sobre a formação inimiga; a explosão sacode o campo inteiro.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3100",
      source: "Evento especial Halloween",
      synthesis: {
        amount: 120,
        silver: 22500,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6197",
    name: "Rin Nohara",
    slug: "rin-nohara",
    wikiSlug: "rin-nohara",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    source: "Avanço ninja / loja de cartas",
    inSummonPool: false,
    baseStats: {
      vida: 995,
      ataque: 935,
      defesa: 6,
      velocidade: 1,
      armadura: 17,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3099",
      source: "Loja do Dojo",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6198",
    name: "Kurenai",
    slug: "kurenai",
    wikiSlug: "kurenai",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Cura",
    source: "Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1005,
      ataque: 925,
      defesa: 6,
      velocidade: 1,
      armadura: 16,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3103",
      source: "Elite 13-4",
      synthesis: {
        amount: 10,
        silver: 100,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6199",
    name: "Oboro",
    slug: "oboro",
    wikiSlug: "oboro",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Orochimaru",
        name: "Caminho da serpente",
        description:
          "Rajada de serpentes que acerta {targets} inimigos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6200",
    name: "Gozu",
    slug: "gozu",
    wikiSlug: "gozu",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Equilíbrio",
    source: "Avanço ninja",
    inSummonPool: false,
    baseStats: {
      vida: 1547,
      ataque: 791,
      defesa: 12,
      velocidade: 1,
      armadura: 21,
      penetracao: 35,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6201",
    name: "Chuva Genin de Ataque",
    slug: "chuva-genin-de-ataque",
    wikiSlug: "chuva-genin-de-ataque",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Orochimaru",
        name: "Caminho da serpente",
        description:
          "Rajada de serpentes que acerta {targets} inimigos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6205",
    name: "Shinobi Som de Ataque",
    slug: "shinobi-som-de-ataque",
    wikiSlug: "shinobi-som-de-ataque",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Tenten",
        name: "Esfera Espiral",
        description:
          "Uma explosão que acerta {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6209",
    name: "Areia Nukenin de Ataque",
    slug: "areia-nukenin-de-ataque",
    wikiSlug: "areia-nukenin-de-ataque",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_GaaraShuriken",
        name: "Rajada de Shurikens",
        description: "Lança shurikens para frente, acertando 1 alvo e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6212",
    name: "Saqueador de Defesa",
    slug: "saqueador-de-defesa",
    wikiSlug: "saqueador-de-defesa",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Defesa",
    source: "Jornada caps 25, 27 e 28",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6213",
    name: "Saqueador de Ataque",
    slug: "saqueador-de-ataque",
    wikiSlug: "saqueador-de-ataque",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Ataque",
    source: "Jornada caps 25, 27 e 28",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_12",
        name: "Lanças de fogo",
        description:
          "Lança bolas de fogo que acertam até {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6214",
    name: "Saqueador de Cura",
    slug: "saqueador-de-cura",
    wikiSlug: "saqueador-de-cura",
    stars: 2,
    maxStars: 2,
    maxPlus: 1,
    class: "Cura",
    source: "Jornada caps 25, 27 e 28",
    inSummonPool: false,
    baseStats: {
      vida: 1222,
      ataque: 860,
      defesa: 12,
      velocidade: 1,
      armadura: 34,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_AllHeal",
        name: "Bênção Vital",
        description:
          "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em {heal} do ataque e renovando suas forças no campo de batalha.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6215",
    name: "Akatsuchi",
    slug: "akatsuchi",
    wikiSlug: "akatsuchi",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Jugo",
        name: "Pedregulho",
        description: "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6216",
    name: "Kurotsuchi",
    slug: "kurotsuchi",
    wikiSlug: "kurotsuchi",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_Roshi",
        name: "Bola de Lava do Quatro-Caudas",
        description:
          "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6217",
    name: "Chōza Akimichi",
    slug: "choza-akimichi",
    wikiSlug: "choza-akimichi",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ChojiGiantHands",
        name: "Técnica do Tamanho Múltiplo",
        description:
          "Expande as mãos a um tamanho gigante e golpeia 1 alvo à sua frente, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6218",
    name: "Pain (Caminho Preta)",
    slug: "pain-caminho-preta",
    wikiSlug: "pain-caminho-preta",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_ShinraTensei",
        name: "Shinra Tensei",
        description:
          "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando {damage} do ataque a todos os inimigos.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6219",
    name: "Kinkaku",
    slug: "kinkaku",
    wikiSlug: "kinkaku",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Hot",
        name: "Bola de Fogo",
        description:
          "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "HalfScreen_Generic",
        name: "Grande Aniquilação de Fogo",
        description:
          "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6220",
    name: "Pain (Caminho Animal)",
    slug: "pain-caminho-animal",
    wikiSlug: "pain-caminho-animal",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Folha",
        name: "Folha Explosiva",
        description: "Uma explosão capaz de mudar tudo, causando {damage} do ataque no inimigo à sua frente!",
      },
      {
        kind: "ativa",
        code: "KibaDashColumn_",
        name: "Presa sobre Presa",
        description:
          "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6221",
    name: "Anko Mitarashi",
    slug: "anko-mitarashi",
    wikiSlug: "anko-mitarashi",
    stars: 3,
    maxStars: 3,
    maxPlus: 1,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "anel-genin",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_AnkoNatal",
        name: "Caminho da serpente",
        description:
          "Rajada de serpentes que acerta {targets} inimigos aleatórios, causando {damage} do ataque e reduzindo o ataque deles em {effectValue} por {rounds} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6222",
    name: "Shikaku Nara",
    slug: "shikaku-nara",
    wikiSlug: "shikaku-nara",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_ShikamaruKagemane",
        name: "Kagemane no Jutsu",
        description:
          "A sombra se estende em lanças e prende {targets} inimigos ao mesmo tempo, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6223",
    name: "Shibi Aburame",
    slug: "shibi-aburame",
    wikiSlug: "shibi-aburame",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 2174,
      ataque: 480,
      defesa: 40,
      velocidade: 1,
      armadura: 60,
      penetracao: 18,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_Kunai",
        name: "Kunai",
        description: "Lança uma Kunai, acertando o adversário e causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Shino",
        name: "Insetos Devastadores",
        description:
          "Uma explosão de insetos que ataca {targets} alvos aleatórios, causando {damage} do ataque em cada um.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6224",
    name: "Chōjūrō",
    slug: "chojuro",
    wikiSlug: "chojuro",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 993,
      defesa: 10,
      velocidade: 1,
      armadura: 18,
      penetracao: 41,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "DashDirectStrike_",
        name: "Investida Direta",
        description: "Avança contra o adversário, acertando um golpe direto que causa {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_MeiGata",
        name: "Onda Raivosa",
        description: "Libera uma onda gigante, acertando todos os inimigos com {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6225",
    name: "Inoichi Yamanaka",
    slug: "inoichi-yamanaka",
    wikiSlug: "inoichi-yamanaka",
    stars: 4,
    maxStars: 4,
    maxPlus: 2,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1222,
      ataque: 860,
      defesa: 12,
      velocidade: 1,
      armadura: 34,
      penetracao: 15,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "capa-de-armadura",
      bandana: "bandana",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "Action_InoConfusion",
        name: "Confusão da Mente",
        description:
          "Ao acertar o inimigo, causa {damage} do ataque e o deixa confuso por {rounds} rodada, atacando um próprio aliado.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6226",
    name: "Koyuki Kazahana",
    slug: "koyuki-kazahana",
    wikiSlug: "koyuki-kazahana",
    stars: 5,
    maxStars: 6,
    class: "Cura",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_CureBasic",
        name: "Essência",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
      {
        kind: "ativa",
        code: "ActionData_Cure",
        name: "Técnica curativa",
        description:
          "Utiliza chakra para curar os ferimentos do aliado com menor HP em {heal} do ataque e recuperar sua energia vital.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3111",
      source: "Elite 28-4, 28-9 e 28-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6227",
    name: "Dotō Kazahana",
    slug: "doto-kazahana",
    wikiSlug: "doto-kazahana",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Guren",
        name: "Cristal Devastador",
        description: "Causa uma grande quantidade de dano ao inimigo com menor HP: {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3112",
      source: "Elite 28-5, 28-6, 28-7 e 28-10",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6228",
    name: "Fubuki Kakuyoku",
    slug: "fubuki-kakuyoku",
    wikiSlug: "fubuki-kakuyoku",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3113",
      source: "Elite 27-2, 27-4, 27-8, 27-10, 28-2 e 28-8",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6229",
    name: "Mizore Fuyukuma",
    slug: "mizore-fuyukuma",
    wikiSlug: "mizore-fuyukuma",
    stars: 5,
    maxStars: 6,
    class: "Defesa",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_SuigetsuHidrificacao",
        name: "Hidrificação",
        description:
          "Ao ser derrotado, o corpo de Suigetsu se liquefaz e se reconstitui, revivendo com {revive} do HP máximo (uma vez por estágio).",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          vida: 385,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          vida: 625,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          vida: 1025,
        },
      },
      {
        stars: 6,
        bonus: {
          vida: 1845,
        },
      },
    ],
    fragment: {
      gameId: "3114",
      source: "Elite 27-3, 27-5, 27-7, 27-10, 28-3 e 28-8",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6230",
    name: "Nadare Rōga",
    slug: "nadare-roga",
    wikiSlug: "nadare-roga",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1015,
      ataque: 952,
      defesa: 5,
      velocidade: 1,
      armadura: 25,
      penetracao: 40,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "kubikiribocho",
      armadura: "camiseta-uchiha",
      bandana: "martelo-maca",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_BulletJatoAgua",
        name: "Maré da Imperatriz",
        description:
          "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "Action_Water",
        name: "Bala de Água",
        description:
          "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    fragment: {
      gameId: "3115",
      source: "Elite 27-6, 27-9, 27-10, 28-1 e 28-8",
      synthesis: {
        amount: 80,
        silver: 15000,
      },
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6231",
    name: "Maito Guy Noturno",
    slug: "maito-guy-noturno",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1052,
      ataque: 1264,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "Action_BasicMifune",
        name: "Corte Samurai",
        description: "Corte honrado que acerta o alvo com menor HP, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "NewMifuneSkill",
        name: "Lámina afiada",
        description: "Dispara um corte afiado no alvo com menor HP, causando {damage} do ataque.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/maito-guy-noturno-5.webp",
      width: 400,
      height: 344,
      alt: "Arte de Maito Guy Noturno em 5 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
  {
    gameId: "6232",
    name: "Pakura de Natal",
    slug: "pakura-de-natal",
    stars: 5,
    maxStars: 6,
    class: "Ataque",
    inSummonPool: false,
    baseStats: {
      vida: 1052,
      ataque: 1264,
      defesa: 5,
      velocidade: 1,
      armadura: 15,
      penetracao: 50,
      chanceCritico: 0.05,
      danoCritico: 1.7,
      durabilidade: 0.05,
      evasao: 0.01,
      precisao: 0.01,
      cura: 0,
    },
    starterEquipment: {
      arma: "shurikens",
      armadura: "capa-de-armadura",
      bandana: "corvo-marionete",
    },
    jutsus: [
      {
        kind: "comum",
        code: "ActionData_PakuraOrb",
        name: "Shakuton: Orbe Escaldante",
        description:
          "Lança uma esfera de calor do Shakuton contra 1 alvo à sua frente, causando {damage} do ataque.",
      },
      {
        kind: "ativa",
        code: "ActionData_PakuraScorch",
        name: "Shakuton: Kajōsatsu",
        description:
          "Cria esferas de calor do Shakuton que voam até {targets} alvos inimigos aleatórios e evaporam a água dos seus corpos, causando {damage} do ataque em cada um. Os alvos queimam por {rounds} rodadas, perdendo {dot} do dano do golpe a cada rodada, e ficam ressecados, recebendo {effectValue} a menos de cura por {rounds2} rodadas.",
      },
    ],
    setBonuses: [
      {
        stars: 5,
        plus: 1,
        bonus: {
          ataque: 120,
        },
      },
      {
        stars: 5,
        plus: 2,
        bonus: {
          ataque: 195,
        },
      },
      {
        stars: 5,
        plus: 3,
        bonus: {
          ataque: 320,
        },
      },
      {
        stars: 6,
        bonus: {
          ataque: 575,
        },
      },
    ],
    image: {
      src: "/img/cartas/pakura-de-natal-5.webp",
      width: 336,
      height: 395,
      alt: "Arte de Pakura de Natal em 5 estrelas",
      fit: "contain",
    },
    updatedAt: "2026-12-05",
  },
];

export const pendingCharacters: CatalogPendingCharacter[] = [
  {
    gameId: "6128",
    name: "Nagato Uzumaki Boss",
    reason: "Existe no catálogo; não se sabe se é obtível.",
  },
  {
    gameId: "6194",
    name: "Madara Susanoo",
    reason: "Existe no catálogo; não se sabe se é obtível.",
  },
];
