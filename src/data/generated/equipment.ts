// Gerado por scripts/import-extracao.ts a partir de extracao/wiki_data. Não edite à mão:
// rode `npx tsx scripts/import-extracao.ts` de novo.
import type { Equipment } from "@/types/wiki";

export const catalogEquipment: Equipment[] = [
  {
    gameId: "1",
    slug: "kubikiribocho",
    name: "Kubikiribocho",
    summary: "Arma de 2★ com Ataque +78, chance de crítico +10%.",
    stars: 2,
    type: "arma",
    statBonus: {
      ataque: 78,
      chanceCritico: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Kubikiribocho",
        text: "Uma das Sete Espadas da Névoa. Parece só um cutelo enorme, mas se regenera com o sangue que bebe e por isso está sempre brilhante e afiada.",
        image: {
          src: "/img/equipamentos/kubikiribocho-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Kubikiribocho",
        },
      },
      {
        fromStars: 3,
        name: "Hiramekarei",
        text: "A lâmina é tão afiada quanto a firmeza das convicções de quem a empunha. Chega com o vento e faz a alma do inimigo voar.",
        image: {
          src: "/img/equipamentos/kubikiribocho-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Hiramekarei",
        },
      },
      {
        fromStars: 4,
        name: "Samehada",
        text: "Uma das Sete Espadas da Névoa, dizem que é um peixinho que seguia o Três-Caudas. Absorve o chakra do inimigo para curar o dono, mas obedece ou trai conforme a força de quem a empunha.",
        image: {
          src: "/img/equipamentos/kubikiribocho-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Samehada",
        },
      },
      {
        fromStars: 5,
        name: "Shichiseiken",
        text: "Arma sagrada do Sábio dos Seis Caminhos, capaz de selar bijuus. A lâmina revela uma palavra do inimigo: se ele a disser, é selado.",
        image: {
          src: "/img/equipamentos/kubikiribocho-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Shichiseiken",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3e-1-150",
            name: "Certificado de Arma de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-151",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-152",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-153",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-155",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-156",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-157",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-158",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/kubikiribocho-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Kubikiribocho",
    },
  },
  {
    gameId: "10",
    slug: "bandana",
    name: "Bandana",
    summary: "Bandana de 2★ com HP +251, armadura +1.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      armadura: 1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Bandana",
        text: "O protetor de testa com o símbolo da aldeia, prova de que o ninja foi aprovado na academia.",
        image: {
          src: "/img/equipamentos/bandana-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Bandana",
        },
      },
      {
        fromStars: 3,
        name: "Máscara de Oxigênio",
        text: "Equipamento indispensável dos ninjas da Chuva: permite respirar debaixo d'água e protege contra gases venenosos.",
        image: {
          src: "/img/equipamentos/bandana-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Máscara de Oxigênio",
        },
      },
      {
        fromStars: 4,
        name: "Máscara Obito",
        text: "A máscara laranja em espiral de Tobi. Esconde o rosto e a verdadeira identidade de quem a usa.",
        image: {
          src: "/img/equipamentos/bandana-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Máscara Obito",
        },
      },
      {
        fromStars: 5,
        name: "Máscara Samsara",
        text: "Máscara usada por quem tem o Rinnegan. Assusta os inimigos e esconde a verdadeira identidade.",
        image: {
          src: "/img/equipamentos/bandana-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Máscara Samsara",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "pano-de-juta",
            name: "Pano de Juta",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tecido-de-algodao",
            name: "Tecido de Algodão",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-misto-113",
            name: "Tecido Misto",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "tecido-vermelho",
            name: "Tecido Vermelho",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-de-seda-115",
            name: "Tecido de Seda",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tecido-de-poliester",
            name: "Tecido de Poliester",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-de-la",
            name: "Rolo de Tecido de Lã",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "rolo-de-linho",
            name: "Rolo de Linho",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-das-almas",
            name: "Rolo de Tecido das Almas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-mistico",
            name: "Rolo de Tecido Mistico",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-do-sabio",
            name: "Rolo de Tecido do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/bandana-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Bandana",
    },
  },
  {
    gameId: "13",
    slug: "martelo-maca",
    name: "Martelo Maça",
    summary: "Bandana de 2★ com HP +251, penetração +1.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      penetracao: 1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Martelo Maça",
        text: "Arma oculta feita de uma cabeça de metal presa a uma corda longa. Poder de ataque comum.",
        image: {
          src: "/img/equipamentos/martelo-maca-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Martelo Maça",
        },
      },
      {
        fromStars: 3,
        name: "Milho Explosivo",
        text: "Grãos recheados de pólvora: pequenos, discretos e explosivos. Ninguém espera um ataque vindo de uma espiga.",
        image: {
          src: "/img/equipamentos/martelo-maca-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Milho Explosivo",
        },
      },
      {
        fromStars: 4,
        name: "Jindanda",
        text: "Invocado de um pergaminho, é um enorme martelo em forma de concha. Tem um poder de ataque enorme, mas é tão pesado que é difícil de carregar.",
        image: {
          src: "/img/equipamentos/martelo-maca-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Jindanda",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/martelo-maca-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Martelo Maça",
    },
  },
  {
    gameId: "14",
    slug: "corvo-marionete",
    name: "Corvo (Marionete)",
    summary: "Bandana de 2★ com HP +251, chance de crítico +10%.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      chanceCritico: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Corvo (Marionete)",
        text: "Corvo é uma marionete de ataque. Carrega vários tipos de armas e pode soltar qualquer parte do corpo para atacar.",
        image: {
          src: "/img/equipamentos/corvo-marionete-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Corvo (Marionete)",
        },
      },
      {
        fromStars: 3,
        name: "Formiga Negra (Marionete)",
        text: "Marionete de captura: o tronco se abre para prender o inimigo lá dentro, e as lâminas escondidas fazem o resto.",
        image: {
          src: "/img/equipamentos/corvo-marionete-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Formiga Negra (Marionete)",
        },
      },
      {
        fromStars: 4,
        name: "Terceiro Kazekage (Marionete)",
        text: "A mão direita estende várias lâminas; a esquerda se abre e invoca um número imenso de braços de marionete, que ainda escondem veneno e outros mecanismos.",
        image: {
          src: "/img/equipamentos/corvo-marionete-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Terceiro Kazekage (Marionete)",
        },
      },
      {
        fromStars: 5,
        name: "Hiruko (Marionete)",
        text: "Marionete do titereiro mais forte de todos. Poderosa, e tão ágil que parece ter alma própria.",
        image: {
          src: "/img/equipamentos/corvo-marionete-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Hiruko (Marionete)",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-seca",
            name: "Tora de Madeira Seca",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tora-de-cortica",
            name: "Tora de Cortiça",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-de-lei-130",
            name: "Tora de Madeira de Lei",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "ripa-de-madeira-de-runas-131",
            name: "Ripa de Madeira de Runas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "ripa-de-cortica-de-runas-132",
            name: "Ripa de Cortiça de Runas",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-133",
            name: "Tábua de Madeira de Lei",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-runa-134",
            name: "Tábua de Madeira de Runa",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tabua-de-cortica-de-runas",
            name: "Tábua de Cortiça de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-de-runas-136",
            name: "Tábua de Madeira de Lei de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-em-chamas-137",
            name: "Tábua de Madeira em Chamas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-do-sabio-138",
            name: "Tábua de Madeira do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/corvo-marionete-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Corvo (Marionete)",
    },
  },
  {
    gameId: "15",
    slug: "capa-de-armadura",
    name: "Capa de Armadura",
    summary: "Armadura de 2★ com Defesa +78, evasão +10%.",
    stars: 2,
    type: "armadura",
    statBonus: {
      defesa: 78,
      evasao: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Manto",
        text: "Manto rústico, que só serve para cobrir a pele. Defesa básica.",
        image: {
          src: "/img/equipamentos/capa-de-armadura-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Manto",
        },
      },
      {
        fromStars: 3,
        name: "Manto Akatsuki",
        text: "Majestoso manto preto que esconde uma conspiração profunda. As nuvens vermelhas desenhadas nele marcam um caminho de sangue: quem o veste uma vez, veste até o dia da sua morte.",
        image: {
          src: "/img/equipamentos/capa-de-armadura-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Manto Akatsuki",
        },
      },
      {
        fromStars: 4,
        name: "Manto Hokage",
        text: "Veste criada para o Hokage. Não é uma roupa qualquer: mostra que quem a usa tem força e prestígio dignos de reconhecimento.",
        image: {
          src: "/img/equipamentos/capa-de-armadura-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Manto Hokage",
        },
      },
      {
        fromStars: 5,
        name: "Manto Sábio dos Seis Caminhos",
        text: "Diz a lenda que foi vestido por Hagoromo Ōtsutsuki. Impregnado por anos com a energia dele, dá a quem o veste a força de um imortal.",
        image: {
          src: "/img/equipamentos/capa-de-armadura-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Manto Sábio dos Seis Caminhos",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-seca",
            name: "Tora de Madeira Seca",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tora-de-cortica",
            name: "Tora de Cortiça",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-de-lei-130",
            name: "Tora de Madeira de Lei",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-3e-1-180",
            name: "Certificado de Armadura de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "ripa-de-madeira-de-runas-131",
            name: "Ripa de Madeira de Runas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-168",
            name: "Certificado de Armadura de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "ripa-de-cortica-de-runas-132",
            name: "Ripa de Cortiça de Runas",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-1-169",
            name: "Certificado de Armadura de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-133",
            name: "Tábua de Madeira de Lei",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-2-170",
            name: "Certificado de Armadura de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-runa-134",
            name: "Tábua de Madeira de Runa",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-171",
            name: "Certificado de Armadura de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tabua-de-cortica-de-runas",
            name: "Tábua de Cortiça de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-1-172",
            name: "Certificado de Armadura de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-de-runas-136",
            name: "Tábua de Madeira de Lei de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-2-173",
            name: "Certificado de Armadura de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-em-chamas-137",
            name: "Tábua de Madeira em Chamas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-3-174",
            name: "Certificado de Armadura de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-do-sabio-138",
            name: "Tábua de Madeira do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-armadura-de-6e-175",
            name: "Certificado de Armadura de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/capa-de-armadura-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Manto",
    },
  },
  {
    gameId: "2",
    slug: "camiseta-uchiha",
    name: "Camiseta Uchiha",
    summary: "Armadura de 2★ com Defesa +78, durabilidade +10%.",
    stars: 2,
    type: "armadura",
    statBonus: {
      defesa: 78,
      durabilidade: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Camiseta Uchiha",
        text: "Traz o leque do clã Uchiha nas costas. Leve e resistente, é o orgulho de quem carrega o sangue do clã.",
        image: {
          src: "/img/equipamentos/camiseta-uchiha-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Camiseta Uchiha",
        },
      },
      {
        fromStars: 3,
        name: "Uniforme de Konoha",
        text: "O uniforme shinobi mais simples. Tem muitos bolsos largos para carregar as ferramentas ninja.",
        image: {
          src: "/img/equipamentos/camiseta-uchiha-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Uniforme de Konoha",
        },
      },
      {
        fromStars: 4,
        name: "Uniforme de Combate",
        text: "Especialidade do País da Neve: uma armadura de chakra.",
        image: {
          src: "/img/equipamentos/camiseta-uchiha-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Uniforme de Combate",
        },
      },
      {
        fromStars: 5,
        name: "Armadura Antiga",
        text: "Diz a lenda que foi usada pelo Primeiro Hokage e por Madara. Pesada e sólida, mas permite se mover com agilidade. Tem altíssima defesa: o ápice entre as armaduras.",
        image: {
          src: "/img/equipamentos/camiseta-uchiha-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Armadura Antiga",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-seca",
            name: "Tora de Madeira Seca",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tora-de-cortica",
            name: "Tora de Cortiça",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-de-lei-130",
            name: "Tora de Madeira de Lei",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-3e-1-180",
            name: "Certificado de Armadura de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "ripa-de-madeira-de-runas-131",
            name: "Ripa de Madeira de Runas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-168",
            name: "Certificado de Armadura de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "ripa-de-cortica-de-runas-132",
            name: "Ripa de Cortiça de Runas",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-1-169",
            name: "Certificado de Armadura de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-133",
            name: "Tábua de Madeira de Lei",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-2-170",
            name: "Certificado de Armadura de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-runa-134",
            name: "Tábua de Madeira de Runa",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-171",
            name: "Certificado de Armadura de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tabua-de-cortica-de-runas",
            name: "Tábua de Cortiça de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-1-172",
            name: "Certificado de Armadura de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-de-runas-136",
            name: "Tábua de Madeira de Lei de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-2-173",
            name: "Certificado de Armadura de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-em-chamas-137",
            name: "Tábua de Madeira em Chamas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-3-174",
            name: "Certificado de Armadura de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-do-sabio-138",
            name: "Tábua de Madeira do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-armadura-de-6e-175",
            name: "Certificado de Armadura de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/camiseta-uchiha-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Camiseta Uchiha",
    },
  },
  {
    gameId: "20",
    slug: "bolsa-de-perna",
    name: "Bolsa de Perna",
    summary: "Bandana de 2★ com HP +251, bônus de cura +1.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      cura: 1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Bolsa de Perna",
        text: "Acessório básico do arsenal ninja: carrega pílulas de soldado, shurikens e outras coisas.",
        image: {
          src: "/img/equipamentos/bolsa-de-perna-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Bolsa de Perna",
        },
      },
      {
        fromStars: 3,
        name: "Mochila Ninja",
        text: "Apesar de ser só uma mochila comum, carrega uma grande quantidade de itens.",
        image: {
          src: "/img/equipamentos/bolsa-de-perna-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Mochila Ninja",
        },
      },
      {
        fromStars: 4,
        name: "Cabaça de Areia",
        text: "Cabaça usada como recipiente para areia. A areia lá dentro defende o usuário automaticamente.",
        image: {
          src: "/img/equipamentos/bolsa-de-perna-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Cabaça de Areia",
        },
      },
      {
        fromStars: 5,
        name: "Benihisago",
        text: "Arma sagrada do Sábio dos Seis Caminhos. No dia a dia passa despercebida guardando saquê, mas já selou bijuus terríveis e pode selar corpo e alma de quem for amaldiçoado pela Shichiseiken.",
        image: {
          src: "/img/equipamentos/bolsa-de-perna-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Benihisago",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "pano-de-juta",
            name: "Pano de Juta",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tecido-de-algodao",
            name: "Tecido de Algodão",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-misto-113",
            name: "Tecido Misto",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "tecido-vermelho",
            name: "Tecido Vermelho",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-de-seda-115",
            name: "Tecido de Seda",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tecido-de-poliester",
            name: "Tecido de Poliester",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-de-la",
            name: "Rolo de Tecido de Lã",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "rolo-de-linho",
            name: "Rolo de Linho",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-das-almas",
            name: "Rolo de Tecido das Almas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-mistico",
            name: "Rolo de Tecido Mistico",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-do-sabio",
            name: "Rolo de Tecido do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/bolsa-de-perna-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Bolsa de Perna",
    },
  },
  {
    gameId: "21",
    slug: "shurikens-de-precisao",
    name: "Shurikens de Precisão",
    summary: "Arma de 2★ com Ataque +78, precisão +10%.",
    stars: 2,
    type: "arma",
    statBonus: {
      ataque: 78,
      precisao: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Shuriken",
        text: "Arma ninja básica. Pode ser carregada em grande número e tem diversas formas.",
        image: {
          src: "/img/equipamentos/shurikens-de-precisao-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Shuriken",
        },
      },
      {
        fromStars: 3,
        name: "Shuriken de Vento",
        text: "Maior que as shurikens comuns e com forte poder de ataque. No arremesso, se divide em várias lâminas e atinge uma grande área.",
        image: {
          src: "/img/equipamentos/shurikens-de-precisao-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Shuriken de Vento",
        },
      },
      {
        fromStars: 4,
        name: "Shuriken de Sombra",
        text: "Versão avançada da Shuriken de Vento: a segunda lâmina se esconde na sombra da primeira, e o inimigo não tem como se defender.",
        image: {
          src: "/img/equipamentos/shurikens-de-precisao-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Shuriken de Sombra",
        },
      },
      {
        fromStars: 5,
        name: "Kamui Shuriken",
        text: "Shuriken fundida com o poder do Kamui. Tem forte ataque a longa distância e já cortou as caudas de várias bijuus.",
        image: {
          src: "/img/equipamentos/shurikens-de-precisao-5.webp",
          width: 103,
          height: 104,
          alt: "Ícone de Kamui Shuriken",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3e-1-150",
            name: "Certificado de Arma de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-151",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-152",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-153",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-155",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-156",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-157",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-158",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/shurikens-de-precisao-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Shuriken",
    },
  },
  {
    gameId: "3",
    slug: "anel-genin",
    name: "Anel Genin",
    summary: "Bandana de 2★ com HP +251, precisão +10%.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      precisao: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Anel Genin",
        text: "Anel de cobre entregue aos novos genins. Simples, mas marca o começo do caminho ninja.",
        image: {
          src: "/img/equipamentos/anel-genin-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Anel Genin",
        },
      },
      {
        fromStars: 3,
        name: "Anel Chūnin",
        text: "Ter este anel indica que você já é um chūnin talentoso, capaz de agir por conta própria.",
        image: {
          src: "/img/equipamentos/anel-genin-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Anel Chūnin",
        },
      },
      {
        fromStars: 4,
        name: "Anel Akatsuki",
        text: "Símbolo da Akatsuki: se encontrar um shinobi usando este anel, pode ter certeza de que ele faz parte do grupo.",
        image: {
          src: "/img/equipamentos/anel-genin-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Anel Akatsuki",
        },
      },
      {
        fromStars: 5,
        name: "Anel Samsara",
        text: "Símbolo do poder do Rinnegan. Fortalece esses olhos e permite lançar num piscar de olhos jutsus como o Caminho de Naraka e o Caminho de Asura.",
        image: {
          src: "/img/equipamentos/anel-genin-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Anel Samsara",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/anel-genin-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Anel Genin",
    },
  },
  {
    gameId: "4",
    slug: "shurikens",
    name: "Shurikens",
    summary: "Arma de 2★ com Ataque +78, precisão +10%.",
    stars: 2,
    type: "arma",
    statBonus: {
      ataque: 78,
      precisao: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Kunai",
        text: "Acessório básico do arsenal ninja em forma de pequena espada: compacta, fácil de carregar e de esconder, serve para ataques de curto e de longo alcance.",
        image: {
          src: "/img/equipamentos/shurikens-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Kunai",
        },
      },
      {
        fromStars: 3,
        name: "Facas de Chakra",
        text: "Facas que se fundem com chakra. Imbuídas com chakra de vento, ficam tão afiadas que atravessam pedra com facilidade.",
        image: {
          src: "/img/equipamentos/shurikens-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Facas de Chakra",
        },
      },
      {
        fromStars: 4,
        name: "Kunai Especial",
        text: "Criada pelo Segundo Hokage e aperfeiçoada pelo Quarto, esta kunai especial permite usar o jutsu de teletransporte.",
        image: {
          src: "/img/equipamentos/shurikens-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Kunai Especial",
        },
      },
      {
        fromStars: 5,
        name: "Kunai Hiraishin",
        text: "Kunai do jutsu de teletransporte. Quem é atingido por ela fica marcado pelo selo gravado na lâmina.",
        image: {
          src: "/img/equipamentos/shurikens-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Kunai Hiraishin",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3e-1-150",
            name: "Certificado de Arma de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-151",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-152",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-153",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-155",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-156",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-157",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-158",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/shurikens-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Kunai",
    },
  },
  {
    gameId: "5",
    slug: "kunai",
    name: "Kunai",
    summary: "Arma de 2★ com Ataque +78, penetração +0,1.",
    stars: 2,
    type: "arma",
    statBonus: {
      ataque: 78,
      penetracao: 0.1,
    },
    forms: [],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3e-1-150",
            name: "Certificado de Arma de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-151",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-152",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-153",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-155",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-156",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-157",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-158",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
  },
  {
    gameId: "7",
    slug: "camiseta",
    name: "Camiseta",
    summary: "Armadura de 2★ com Defesa +78, armadura +1.",
    stars: 2,
    type: "armadura",
    statBonus: {
      defesa: 78,
      armadura: 1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Camiseta",
        text: "Roupa comum, encontrada em qualquer lugar e bem barata. Não espere muito da defesa dela.",
        image: {
          src: "/img/equipamentos/camiseta-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Camiseta",
        },
      },
      {
        fromStars: 3,
        name: "Roupa Casual",
        text: "A roupa que os ninjas vestem fora de missão. Confortável e moderna.",
        image: {
          src: "/img/equipamentos/camiseta-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Roupa Casual",
        },
      },
      {
        fromStars: 4,
        name: "Uniforme Anbu",
        text: "Roupa de combate avançada, entregue só aos ninjas mais experientes. Feita do mesmo material da máscara ANBU: leve, extremamente resistente e com uma defesa impressionante.",
        image: {
          src: "/img/equipamentos/camiseta-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Uniforme Anbu",
        },
      },
      {
        fromStars: 5,
        name: "Uniforme de Guerreiro",
        text: "Uniforme dado apenas aos ninjas de nível Kage. Vestir esta roupa já é um símbolo de poder.",
        image: {
          src: "/img/equipamentos/camiseta-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Uniforme de Guerreiro",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-seca",
            name: "Tora de Madeira Seca",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tora-de-cortica",
            name: "Tora de Cortiça",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tora-de-madeira-de-lei-130",
            name: "Tora de Madeira de Lei",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-3e-1-180",
            name: "Certificado de Armadura de 3E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "ripa-de-madeira-de-runas-131",
            name: "Ripa de Madeira de Runas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-168",
            name: "Certificado de Armadura de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "ripa-de-cortica-de-runas-132",
            name: "Ripa de Cortiça de Runas",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-1-169",
            name: "Certificado de Armadura de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-133",
            name: "Tábua de Madeira de Lei",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-armadura-de-4e-2-170",
            name: "Certificado de Armadura de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-runa-134",
            name: "Tábua de Madeira de Runa",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-171",
            name: "Certificado de Armadura de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tabua-de-cortica-de-runas",
            name: "Tábua de Cortiça de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-1-172",
            name: "Certificado de Armadura de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-de-lei-de-runas-136",
            name: "Tábua de Madeira de Lei de Runas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-2-173",
            name: "Certificado de Armadura de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-em-chamas-137",
            name: "Tábua de Madeira em Chamas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-armadura-de-5e-3-174",
            name: "Certificado de Armadura de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "tabua-de-madeira-do-sabio-138",
            name: "Tábua de Madeira do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-armadura-de-6e-175",
            name: "Certificado de Armadura de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/camiseta-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Camiseta",
    },
  },
  {
    gameId: "8",
    slug: "manual-de-praticas-ninjas",
    name: "Manual de Praticas Ninjas",
    summary: "Bandana de 2★ com HP +251, durabilidade +10%.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      durabilidade: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Manual de Práticas Ninjas",
        text: "Anotações de postura e defesa passadas de mestre para aluno. Todo genin estuda este manual antes da primeira missão.",
        image: {
          src: "/img/equipamentos/manual-de-praticas-ninjas-2.webp",
          width: 98,
          height: 100,
          alt: "Ícone de Manual de Práticas Ninjas",
        },
      },
      {
        fromStars: 3,
        name: "Livro Paraíso do Amasso",
        text: "Uma das obras de Jiraiya, e Kakashi é um dos leitores mais fiéis. Dizem que é rico em histórias de amor, tragédias e guerras psicológicas.",
        image: {
          src: "/img/equipamentos/manual-de-praticas-ninjas-3.webp",
          width: 98,
          height: 100,
          alt: "Ícone de Livro Paraíso do Amasso",
        },
      },
      {
        fromStars: 4,
        name: "Enciclopédia Médica do Clã Nara",
        text: "Registra todo o conhecimento médico do clã Nara, incluindo muitas técnicas secretas e proibidas. Diz a lenda que uma delas pode trazer os mortos de volta à vida.",
        image: {
          src: "/img/equipamentos/manual-de-praticas-ninjas-4.webp",
          width: 98,
          height: 100,
          alt: "Ícone de Enciclopédia Médica do Clã Nara",
        },
      },
      {
        fromStars: 5,
        name: "Livro dos Ninjas Renegados",
        text: "O Livro Bingo: fichas, recompensas e técnicas de todos os ninjas renegados. Conhecer o inimigo é metade da vitória.",
        image: {
          src: "/img/equipamentos/manual-de-praticas-ninjas-5.webp",
          width: 98,
          height: 100,
          alt: "Ícone de Livro dos Ninjas Renegados",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "pano-de-juta",
            name: "Pano de Juta",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "tecido-de-algodao",
            name: "Tecido de Algodão",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-misto-113",
            name: "Tecido Misto",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "tecido-vermelho",
            name: "Tecido Vermelho",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "tecido-de-seda-115",
            name: "Tecido de Seda",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "tecido-de-poliester",
            name: "Tecido de Poliester",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-de-la",
            name: "Rolo de Tecido de Lã",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "rolo-de-linho",
            name: "Rolo de Linho",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-das-almas",
            name: "Rolo de Tecido das Almas",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-mistico",
            name: "Rolo de Tecido Mistico",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "rolo-de-tecido-do-sabio",
            name: "Rolo de Tecido do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/manual-de-praticas-ninjas-2.webp",
      width: 98,
      height: 100,
      alt: "Ícone de Manual de Práticas Ninjas",
    },
  },
  {
    gameId: "9",
    slug: "colar-ninja",
    name: "Colar Ninja",
    summary: "Bandana de 2★ com HP +251, evasão +10%.",
    stars: 2,
    type: "bandana",
    statBonus: {
      vida: 251,
      evasao: 0.1,
    },
    forms: [
      {
        fromStars: 2,
        name: "Colar Ninja",
        text: "Um colar comum, mas dizem que nele está selada uma energia desconhecida.",
        image: {
          src: "/img/equipamentos/colar-ninja-2.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Colar Ninja",
        },
      },
      {
        fromStars: 3,
        name: "Colar Mangekyō",
        text: "Colar com o padrão do Mangekyō Sharingan. Dizem que aguça os reflexos de quem o usa.",
        image: {
          src: "/img/equipamentos/colar-ninja-3.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Colar Mangekyō",
        },
      },
      {
        fromStars: 4,
        name: "Colar do Primeiro Hokage",
        text: "Relíquia do Primeiro Hokage. Chegou a Naruto pelas mãos de Tsunade; dizem que guarda um poder de selamento.",
        image: {
          src: "/img/equipamentos/colar-ninja-4.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Colar do Primeiro Hokage",
        },
      },
      {
        fromStars: 5,
        name: "Colar Ōtsutsuki",
        text: "Carrega o poder do Sábio dos Seis Caminhos e dá a quem o usa o chakra original mais puro.",
        image: {
          src: "/img/equipamentos/colar-ninja-5.webp",
          width: 102,
          height: 104,
          alt: "Ícone de Colar Ōtsutsuki",
        },
      },
    ],
    upgrades: [
      {
        from: {
          stars: 2,
        },
        to: {
          stars: 2,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "minerio-de-cobre",
            name: "Minério de Cobre",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 2,
          plus: 1,
        },
        to: {
          stars: 3,
        },
        costs: [
          {
            itemSlug: "minerio-de-platina",
            name: "Minério de Platina",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
        },
        to: {
          stars: 3,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro",
            name: "Lingote de Ferro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-3-1",
            name: "Certificado de Arma de 3+1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 3,
          plus: 1,
        },
        to: {
          stars: 4,
        },
        costs: [
          {
            itemSlug: "lingote-de-ouro-103",
            name: "Lingote de Ouro",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-160",
            name: "Certificado de Arma de 4E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
        },
        to: {
          stars: 4,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-brita",
            name: "Lingote de Brita",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-1",
            name: "Magatama nível 1",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-1-161",
            name: "Certificado de Arma de 4E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 1,
        },
        to: {
          stars: 4,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "lingote-de-mithril",
            name: "Lingote de Mithril",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-2",
            name: "Magatama nível 2",
            quantity: 1,
          },
          {
            itemSlug: "certificado-de-arma-de-4e-2-162",
            name: "Certificado de Arma de 4E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 4,
          plus: 2,
        },
        to: {
          stars: 5,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-mistico",
            name: "Lingote de Ferro Místico",
            quantity: 8,
          },
          {
            itemSlug: "magatama-nivel-3",
            name: "Magatama nível 3",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-madeira-123",
            name: "Runa de Liberação de Madeira",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-163",
            name: "Certificado de Arma de 5E",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
        },
        to: {
          stars: 5,
          plus: 1,
        },
        costs: [
          {
            itemSlug: "lingote-de-lapis-lazuli",
            name: "Lingote de Lápis-lazúli",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-4",
            name: "Magatama nível 4",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-gelo-124",
            name: "Runa de Liberação de Gelo",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-1-164",
            name: "Certificado de Arma de 5E +1",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 1,
        },
        to: {
          stars: 5,
          plus: 2,
        },
        costs: [
          {
            itemSlug: "minerals-equip-purple-atk-3",
            name: "Minerals Equip Purple Atk 3",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-5",
            name: "Magatama nível 5",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-chamas-125",
            name: "Runa de Liberação de Chamas",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-2-165",
            name: "Certificado de Arma de 5E +2",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 2,
        },
        to: {
          stars: 5,
          plus: 3,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-yoton",
            name: "Lingote de Ferro Yoton",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-6",
            name: "Magatama nível 6",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-de-relampago-126",
            name: "Runa de Liberação de Relâmpago",
            quantity: 5,
          },
          {
            itemSlug: "certificado-de-arma-de-5e-3-166",
            name: "Certificado de Arma de 5E +3",
            quantity: 1,
          },
        ],
      },
      {
        from: {
          stars: 5,
          plus: 3,
        },
        to: {
          stars: 6,
        },
        costs: [
          {
            itemSlug: "lingote-de-ferro-do-sabio",
            name: "Lingote de Ferro do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "magatama-nivel-7",
            name: "Magatama nível 7",
            quantity: 1,
          },
          {
            itemSlug: "runa-de-liberacao-do-sabio",
            name: "Runa de Liberação do Sábio",
            quantity: 10,
          },
          {
            itemSlug: "certificado-de-arma-de-6e-167",
            name: "Certificado de Arma de 6E",
            quantity: 1,
          },
        ],
      },
    ],
    updatedAt: "2026-12-05",
    image: {
      src: "/img/equipamentos/colar-ninja-2.webp",
      width: 102,
      height: 104,
      alt: "Ícone de Colar Ninja",
    },
  },
];
