import type { Card, Jutsu } from "@/types/wiki";
import { atlasCard } from "./cards";

// Gerado a partir das gravações do Atlas do jogo de 13/11/2026 (vídeos das 11:48 e 13:00).
// Status do nível 1 de cada estrela exibida no vídeo. Niguiri veio de um print enviado depois.
// `unobtainable`: a ficha não mostra "Obter caminho", ou seja, a carta ainda não pode ser obtida.

const j = (name: string, kind: Jutsu["kind"], description: string): Jutsu => ({ name, kind, description });

export const atlasCards: Card[] = [
  atlasCard({
    slug: "asura-6-bracos",
    name: "Asura 6 Braços",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1188, 1315],
      [6, 1426, 1578],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Artilharia Celestial dos Seis Caminhos",
        "ativa",
        "Cada impacto carrega o peso da solidão do inimigo: quanto menos alvos restarem, maior é o poder concentrado da explosão. A força não se divide... ela se afia. Mecânica: o dano total, de 210% do ataque, é dividido igualmente entre todos os inimigos vivos no momento do impacto. Quanto menor o número de inimigos, maior o dano individual causado.",
      ),
    ],
  }),
  atlasCard({
    slug: "deidara-explosao-final",
    name: "Deidara: Explosão Final",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1108, 1375],
      [6, 1330, 1650],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Explosão Deidara",
        "ativa",
        "Canaliza a explosão como uma arte, atingindo 3 alvos aleatórios com 100% do ataque.",
      ),
      j(
        "Explosão Final",
        "passiva",
        "Ao ser eliminado, move-se ao centro da tela, explodindo os inimigos com 120% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "fu-yamanaka",
    name: "Fū Yamanaka",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Perturbação Mental",
        "ativa",
        "Dispara chakra mental em 1 inimigo, causando 100% do ataque; ao acertar, tem 30% de chance de deixá-lo confuso, atacando um próprio aliado.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "guren",
    name: "Guren",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1277, 1393],
      [6, 1533, 1672],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Cristal Devastador",
        "ativa",
        "Causa uma grande quantidade de dano ao inimigo com menor HP: 110% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "fada-de-natal",
    name: "Fada de Natal",
    class: "Híbrido",
    stars: 5,
    levels: [
      [5, 1280, 1550],
      [6, 1536, 1860],
    ],
    jutsus: [
      j(
        "Técnica curativa",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Shinra Tensei",
        "ativa",
        "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "hanzo-salamandra",
    name: "Hanzo Salamandra",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1265, 1497],
      [6, 1518, 1797],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Veneno da Salamandra",
        "ativa",
        "Dispara veneno em área, causando 80% do ataque em todos os inimigos e envenenando os atingidos por 2 rodadas: a cada rodada, eles perdem 40% do dano do golpe.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "hinata-mexicana",
    name: "Hinata Mexicana",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1068, 1512],
      [6, 1282, 1815],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "hinata-de-natal",
    name: "Hinata de Natal",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1060, 1531],
      [6, 1272, 1837],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "ino-perturbacao-da-mente",
    name: "Ino Perturbação da Mente",
    class: "Híbrido",
    stars: 5,
    levels: [
      [5, 1175, 1350],
      [6, 1410, 1620],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Confusão da Mente",
        "ativa",
        "Ao acertar o inimigo, causa 100% do ataque e o deixa confuso por 1 rodada, atacando um próprio aliado.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "ino-de-natal",
    name: "Ino de Natal",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1037, 1562],
      [6, 1245, 1875],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "jiraya-o-heroi",
    name: "Jiraya, o Herói",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Combustão",
        "ativa",
        "Lança chakra moldado em parede de fogo, acertando todos os inimigos com 100% do ataque e causando combustão por 2 rodadas: a cada rodada, eles perdem 40% do dano do golpe.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kakashi-de-natal",
    name: "Kakashi de Natal",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1215, 1275],
      [6, 1458, 1530],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j("Kamui", "ativa", "Acerta o inimigo com menor HP em outra dimensão, causando 100% do ataque."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kakuzu-reencarnado",
    name: "Kakuzu Reencarnado",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1251, 1387],
      [6, 1501, 1665],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Destruidor de Corações",
        "ativa",
        "Mira no inimigo com o menor HP e desfere um golpe destruindo seu coração, causando 180% do ataque. O alvo eliminado não poderá ser revivido durante toda a partida.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "konan-festival-lunar",
    name: "Konan Festival Lunar",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1315, 1525],
      [6, 1578, 1830],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Asas explosivas de Papel",
        "ativa",
        "Acerta até 2 alvos em 1 coluna, causando 100% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "mei-gata",
    name: "Mei Gata",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1278],
      [6, 1492, 1534],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j("Onda Raivosa", "ativa", "Libera uma onda gigante, acertando todos os inimigos com 80% do ataque."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "nagato-de-pascoa",
    name: "Nagato de Páscoa",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1251, 1387],
      [6, 1501, 1665],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Drenagem do Caminho Deva",
        "ativa",
        "Nagato ataca o inimigo à sua frente, causando 90% do ataque, e converte parte do dano causado em vida. Quanto maior o impacto, mais intensa é a absorção. A dor do inimigo... é a sua salvação. Mecânica: cura 100% do dano causado ao alvo.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "sakura-de-natal",
    name: "Sakura de Natal",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1162, 1262],
      [6, 1395, 1515],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida em um só toque, curando o aliado com menor HP em 150% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "shikamaru-de-natal",
    name: "Shikamaru de Natal",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 856, 2066],
      [6, 1027, 2479],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Mira Estratégica",
        "ativa",
        "Acerta 3 alvos aleatórios com 110% do ataque e reduz em 30% a armadura deles por 2 rodadas.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "temari-de-natal",
    name: "Temari de Natal",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1313, 1440],
      [6, 1576, 1728],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Tornado Cortante",
        "ativa",
        "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "tenten-brasileira",
    name: "Tenten Brasileira",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1396, 1396],
      [6, 1675, 1675],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "yamato-da-floresta",
    name: "Yamato da Floresta",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 996, 1688],
      [6, 1195, 2026],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Enterro Eterno da Árvore",
        "ativa",
        "Faz crescer uma fileira de árvores no chão para atacar os inimigos da frente, causando 200% do ataque, e sela a fera de caudas para diminuir a fúria dela em 50.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "asuma",
    name: "Asuma",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 751, 2315],
      [6, 901, 2778],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j("Kunai", "ativa", "Lança uma Kunai, acertando o adversário e causando 100% do ataque."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "deidara",
    name: "Deidara",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1050, 1440],
      [6, 1260, 1728],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Explosão Deidara",
        "ativa",
        "Canaliza a explosão como uma arte, atingindo 3 alvos aleatórios com 100% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "gaara-defesa",
    name: "Gaara Defesa",
    class: "Defesa",
    stars: 5,
    levels: [
      [5, 270, 2456],
      [6, 324, 2947],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Defesa Absoluta",
        "ativa",
        "Fortalece as defesas de todos os aliados, aumentando a Armadura em até 50% por 2 turnos. Se o ataque desencadear um Acerto Crítico, a proteção é reforçada, elevando o bônus para até 60%.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "hagoromo",
    name: "Hagoromo",
    class: "Híbrido",
    stars: 5,
    levels: [
      [5, 1067, 1925],
      [6, 1281, 2310],
    ],
    jutsus: [
      j(
        "Técnica curativa",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Esfera da busca da verdade",
        "ativa",
        "Lança esferas de força dos seis caminhos. Atinge aleatoriamente 2 alvos inimigos, causando 100% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "hashirama",
    name: "Hashirama",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1246, 1313],
      [6, 1495, 1576],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Pilar do Deus Árvore",
        "ativa",
        "A floresta escolhe o mais ferido. Um pilar de madeira irrompe do solo sob o inimigo com menos vida e o perfura com a força do Deus Árvore, causando 100% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "ino",
    name: "Ino",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1056, 1525],
      [6, 1267, 1830],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "itachi-edo",
    name: "Itachi Edo",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1215, 1275],
      [6, 1458, 1530],
    ],
    jutsus: [
      j(
        "Amaterasu",
        "comum",
        "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha de trás inimiga, causando 60% do ataque em cada inimigo.",
      ),
      j(
        "Izanagi",
        "ativa",
        "Ataca o inimigo com menor HP em uma fenda dimensional, causando 100% do ataque e reduzindo o ataque do alvo em 50% por 2 rodadas.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "itachi-uchiha",
    name: "Itachi Uchiha",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1235, 1295],
      [6, 1482, 1554],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Yasaka Magatama",
        "ativa",
        "Ativa o Susanoo e lança uma shuriken que explode toda a área inimiga, causando 80% do ataque em cada inimigo.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kabuto-modo-sennin",
    name: "Kabuto (Modo Sennin)",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 925, 1812],
      [6, 1110, 2175],
    ],
    jutsus: [
      j(
        "Técnica curativa",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
      j("Edo Tensei", "passiva", "Revive um aliado caído com 30% da vida, uma vez por batalha."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "karin-uzumaki",
    name: "Karin Uzumaki",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1131, 1268],
      [6, 1357, 1522],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kimimaro-halloween",
    name: "Kimimaro Halloween",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1235, 1295],
      [6, 1482, 1554],
    ],
    jutsus: [
      j(
        "Estilhaço de Osso",
        "comum",
        "Um osso é lançado como uma adaga, atingindo o inimigo à sua frente e causando 70% do ataque.",
      ),
      j(
        "Ossos Devastadores",
        "ativa",
        "Lanças ósseas emergem do chão, perfurando todos os inimigos da linha de trás e causando 60% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kisame",
    name: "Kisame",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 668, 2081],
      [6, 802, 2497],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Dragão de Água",
        "ativa",
        "O Dragão de Água é disparado com precisão letal, atingindo 3 inimigos aleatórios com 70% do ataque, cortante e veloz como uma lâmina d'água.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "konan",
    name: "Konan",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1400],
      [6, 1428, 1680],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Asas explosivas de Papel",
        "ativa",
        "Acerta até 2 alvos em 1 coluna, causando 100% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "kushina-uzumaki",
    name: "Kushina Uzumaki",
    class: "Híbrido",
    stars: 5,
    levels: [
      [5, 1123, 1437],
      [6, 1348, 1725],
    ],
    jutsus: [
      j(
        "Técnica curativa",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Correntes Ardentes",
        "ativa",
        "Atordoa o inimigo à sua frente, causando 120% do ataque; se ele já estiver sob o stun da Bijuu, prolonga a duração em +1 rodada.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "madara-uchiha",
    name: "Madara Uchiha",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1236, 1320],
      [6, 1483, 1584],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Grande Aniquilação de Fogo",
        "ativa",
        "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com 80% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "mei-terumi",
    name: "Mei Terumi",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1118, 1278],
      [6, 1342, 1534],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Maré da Imperatriz",
        "ativa",
        "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo 100% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "mifune",
    name: "Mifune",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1580, 1315],
      [6, 1896, 1578],
    ],
    jutsus: [
      j("Corte Samurai", "comum", "Corte honrado que acerta o alvo com menor HP, causando 90% do ataque."),
      j("Lâmina afiada", "ativa", "Dispara um corte afiado no alvo com menor HP, causando 110% do ataque."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "minato-hiraishin",
    name: "Minato Hiraishin",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1368, 1565],
      [6, 1642, 1878],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Técnica Hiraishin",
        "ativa",
        "Ataca o alvo com menor HP, devastando-o com seu Rasengan Dimensional e causando 120% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "naruto-bijuu",
    name: "Naruto Bijuu",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 943, 1816],
      [6, 1132, 2179],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Bijuu Dama",
        "ativa",
        "Acerta até 2 alvos em 1 coluna com 170% do ataque, aumentando em 50 a fúria da Bijuu aliada.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "pain",
    name: "Pain",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1278, 1312],
      [6, 1534, 1575],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Shinra Tensei",
        "ativa",
        "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "raikage",
    name: "Raikage",
    class: "Defesa",
    stars: 5,
    levels: [
      [5, 356, 2331],
      [6, 427, 2797],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Lariat Relâmpago",
        "ativa",
        "Arranca na velocidade do raio, freia junto do alvo e o atravessa com o lariat, causando 100% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "roshi",
    name: "Roshi",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1281],
      [6, 1428, 1537],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "sakura-cangaceira",
    name: "Sakura Cangaceira",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1081, 1487],
      [6, 1297, 1785],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Flor do Sertão",
        "ativa",
        "Um disparo ao céu faz brotar energia vital que cura todos os companheiros em 160% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "sasuke-cangaceiro",
    name: "Sasuke Cangaceiro",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1066, 1412],
      [6, 1279, 1695],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Arco de Indra",
        "ativa",
        "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando 80% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "sasuke-feiticeiro",
    name: "Sasuke Feiticeiro",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1355, 1412],
      [6, 1626, 1695],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Arco de Indra",
        "ativa",
        "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando 120% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "shikamaru-investigacao",
    name: "Shikamaru (Investigação)",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1812],
      [6, 1278, 2175],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Mira Estratégica",
        "ativa",
        "Acerta 3 alvos aleatórios com 110% do ataque e reduz em 30% a armadura deles por 2 rodadas.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "tobirama-senju",
    name: "Tobirama Senju",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 942, 1815],
      [6, 1131, 2178],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Dragão de Água",
        "ativa",
        "O Dragão de Água é disparado com precisão letal, atingindo 3 inimigos aleatórios com 70% do ataque, cortante e veloz como uma lâmina d'água.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "tsunade-byakugou",
    name: "Tsunade Byakugou",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1025, 1550],
      [6, 1230, 1860],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Byakugou Katsuyu",
        "ativa",
        "Invoca Katsuyu para compartilhar seu poder regenerativo, curando os 3 aliados com menor HP em 100% do ataque, eliminando Queimadura e Veneno deles e deixando-os imunes por 2 rodadas.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "utakata",
    name: "Utakata",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1175, 1231],
      [6, 1410, 1477],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida em um só toque, curando o aliado com menor HP em 150% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "zabuza",
    name: "Zabuza",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1056, 1445],
      [6, 1267, 1734],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Maré da Imperatriz",
        "ativa",
        "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo 100% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "jiraya-sabio",
    name: "Jiraya Sábio",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1056, 1768],
      [6, 1267, 2122],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Rasengan",
        "ativa",
        "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "torune-aburame",
    name: "Torune Aburame",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1181, 1268],
      [6, 1417, 1522],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Insetos Devastadores",
        "ativa",
        "Uma explosão de insetos que ataca 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "orochimaru-akatsuki",
    name: "Orochimaru Akatsuki",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1368, 1565],
      [6, 1642, 1878],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Serpent Venom",
        "ativa",
        "Envenena o alvo com menor HP, causando 80% do ataque e impedindo qualquer recuperação de HP por 1 turno.",
      ),
    ],
    obtainedFrom: "Loja especial",
  }),
  atlasCard({
    slug: "onoki",
    name: "Onoki",
    class: "Defesa",
    stars: 5,
    levels: [
      [5, 356, 2331],
      [6, 427, 2797],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Destruição de Partículas",
        "ativa",
        "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "shisui-uchiha",
    name: "Shisui Uchiha",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1126, 1137],
      [6, 1351, 1365],
    ],
    jutsus: [
      j(
        "Corte Instantâneo",
        "comum",
        "Avança em alta velocidade e desfere um golpe preciso com sua espada, causando 70% do ataque a um único inimigo.",
      ),
      j(
        "Kotoamatsukami",
        "ativa",
        "Invade silenciosamente a mente de todos os inimigos, causando 100% do ataque e tornando sua percepção completamente distorcida. Durante 2 turnos, o inimigo causa 25% menos dano, perde 25% de precisão e tem 5% de chance de atacar um aliado a cada ação. O efeito ignora imunidades comuns a controle, mas não pode ser reaplicado enquanto estiver ativo.",
      ),
    ],
  }),
  atlasCard({
    slug: "temari-argentina",
    name: "Temari Argentina",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1280, 1441],
      [6, 1536, 1729],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Tornado Cortante",
        "ativa",
        "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "madara-6-caminhos",
    name: "Madara 6 Caminhos",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Olho da Lua",
        "ativa",
        "Libera um olho lunar que causa 80% do ataque nos inimigos em seu raio, absorvendo seu chakra.",
      ),
      j("Edo Tensei", "passiva", "Revive um aliado caído com 30% da vida, uma vez por batalha."),
    ],
    obtainedFrom: "Torre Ninja",
  }),
  atlasCard({
    slug: "obito-6-caminhos",
    name: "Obito 6 Caminhos",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j("Kamui", "ativa", "Acerta o inimigo com menor HP em outra dimensão, causando 100% do ataque."),
    ],
    obtainedFrom: "Desafio Kaguya",
  }),
  atlasCard({
    slug: "suigetsu-hidrificacao",
    name: "Suigetsu Hidrificação",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Projétil presa de Água",
        "ativa",
        "Uma tromba de água em forma de presa se forma sob os pés dos inimigos, atravessando todos os inimigos da última fila e causando 70% do ataque em cada um.",
      ),
      j(
        "Hidrificação",
        "passiva",
        "Ao ser derrotado, o corpo de Suigetsu se liquefaz e se reconstitui, revivendo com 36,1% do HP máximo (uma vez por estágio).",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "naruto-modo-kurama",
    name: "Naruto Modo Kurama",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1305, 1450],
      [6, 1566, 1740],
    ],
    jutsus: [
      j(
        "Mão da Kurama",
        "comum",
        "Estende um braço de chakra da Kurama até 1 inimigo e o golpeia, causando 70% do ataque.",
      ),
      j(
        "Rasenshuriken da Kyubi",
        "ativa",
        "A energia natural se concentra em sua mão, causando 100% do ataque. O Rasenshuriken dilacera todos os inimigos, e o manto de chakra reduz em 12% o dano que os aliados recebem e aumenta em 30% a cura neles, por 2 rodadas.",
      ),
    ],
    obtainedFrom: "Loja Especial",
  }),
  atlasCard({
    slug: "yugito",
    name: "Yugito",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Lanças de fogo",
        "ativa",
        "Lança bolas de fogo que acertam até 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "yagura-karatachi",
    name: "Yagura Karatachi",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j("Onda Raivosa", "ativa", "Libera uma onda gigante, acertando todos os inimigos com 80% do ataque."),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "mu",
    name: "Mū",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Destruição de Partículas",
        "ativa",
        "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "han",
    name: "Han",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "gengetsu-hozuki",
    name: "Gengetsu Hōzuki",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Choro do Deus do Trovão",
        "ativa",
        "Produz um raio, atingindo todos os alvos da primeira fila com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "fu",
    name: "Fū",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Choro do Deus do Trovão",
        "ativa",
        "Produz um raio, atingindo todos os alvos da primeira fila com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "raikage-a",
    name: "Raikage A",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1268],
      [6, 1278, 1522],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Espinho de Relâmpago",
        "ativa",
        "Concentra chakra de relâmpago na forma de um espinho que ataca uma coluna de adversários, causando 100% do ataque em cada um. O jutsu é conhecido como a lança mais poderosa.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "zetsu",
    name: "Zetsu",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1143, 1312],
      [6, 1372, 1575],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    obtainedFrom: "Loja e Avanço ninja",
  }),
  atlasCard({
    slug: "indra",
    name: "Indra",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1251, 1312],
      [6, 1501, 1575],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Lanças de fogo",
        "ativa",
        "Lança bolas de fogo que acertam até 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas",
  }),
  atlasCard({
    slug: "ashura",
    name: "Ashura",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1118, 1562],
      [6, 1342, 1875],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Rasengan",
        "ativa",
        "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas",
  }),
  atlasCard({
    slug: "jovem-naruto",
    name: "Jovem Naruto",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1056, 1815],
      [6, 1267, 2178],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Rasengan",
        "ativa",
        "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "jovem-yahiko",
    name: "Jovem Yahiko",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Shinra Tensei",
        "ativa",
        "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "jovem-konan",
    name: "Jovem Konan",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Asas explosivas de Papel",
        "ativa",
        "Acerta até 2 alvos em 1 coluna, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "jovem-orochimaru",
    name: "Jovem Orochimaru",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Serpent Venom",
        "ativa",
        "Envenena o alvo com menor HP, causando 80% do ataque e impedindo qualquer recuperação de HP por 1 turno.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "itachi-halloween",
    name: "Itachi Halloween",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j(
        "Amaterasu",
        "comum",
        "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha de trás inimiga, causando 60% do ataque em cada inimigo.",
      ),
      j(
        "Izanagi",
        "ativa",
        "Ataca o inimigo com menor HP em uma fenda dimensional, causando 100% do ataque e reduzindo o ataque do alvo em 50% por 2 rodadas.",
      ),
    ],
    obtainedFrom: "Evento Halloween",
  }),
  atlasCard({
    slug: "sakura-halloween",
    name: "Sakura Halloween",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1052, 1537],
      [6, 1263, 1845],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    obtainedFrom: "Evento Halloween",
  }),
  atlasCard({
    slug: "tenten-halloween",
    name: "Tenten Halloween",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1381],
      [6, 1492, 1657],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Evento Halloween",
  }),
  atlasCard({
    slug: "kisame-samehada",
    name: "Kisame Samehada",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1056, 1815],
      [6, 1267, 2178],
    ],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Prisão de Água: Dança do Tubarão",
        "ativa",
        "Kisame se funde à Samehada e ataca 3 inimigos aleatórios, causando 130% do ataque e reduzindo em 30% a cura recebida deles por 2 rodadas. Cada alvo tem 35% de chance de ficar preso numa prisão de água e se afogar, perdendo 30% do dano do golpe por rodada durante 2 rodadas. A Samehada drena 30% do dano causado em quem ficar preso e cura o Kisame.",
      ),
    ],
  }),
  atlasCard({
    slug: "susano",
    name: "Susano",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1251, 1387],
      [6, 1501, 1665],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Arco de Indra",
        "ativa",
        "Usa o corpo completo do Susanoo, combinado ao chakra da fera de 9 caudas, e infunde as flechas para atacar todos os inimigos, causando 120% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Loja especial",
  }),
  atlasCard({
    slug: "tsume-inuzuka",
    name: "Tsume Inuzuka",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1243, 1328],
      [6, 1492, 1594],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "abobora-hidan",
    name: "Abóbora Hidan",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1065, 1875],
      [6, 1278, 2250],
    ],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Preço da Maldição",
        "ativa",
        "Utiliza o sangue do adversário como forma de lançar uma maldição. Causa graves danos a um alvo: 100% do ataque.",
      ),
    ],
    obtainedFrom: "Evento Halloween",
  }),
  atlasCard({
    slug: "kurama-naruto",
    name: "Kurama Naruto",
    class: "Equilíbrio",
    stars: 5,
    levels: [
      [5, 1001, 1762],
      [6, 1201, 2115],
    ],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Bijuudama",
        "ativa",
        "Concentra uma esfera de chakra e a arremessa sobre a formação inimiga, causando 80% do ataque; a explosão sacode o campo inteiro.",
      ),
    ],
    obtainedFrom: "Loja especial",
  }),
  atlasCard({
    slug: "rin-nohara",
    name: "Rin Nohara",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1168, 1243],
      [6, 1402, 1492],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas",
  }),
  atlasCard({
    slug: "koyuki-kazahana",
    name: "Koyuki Kazahana",
    class: "Cura",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "doto-kazahana",
    name: "Dotō Kazahana",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j("Agulha de Gelo", "comum", "Dispara um fragmento de gelo contra 1 inimigo, causando 70% do ataque."),
      j(
        "Nevasca do Dragão Negro",
        "ativa",
        "Invoca um dragão de chakra sombrio que avança sobre 1 inimigo, causando 110% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "fubuki-kakuyoku",
    name: "Fubuki Kakuyoku",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j("Agulha de Gelo", "comum", "Dispara um fragmento de gelo contra 1 inimigo, causando 70% do ataque."),
      j(
        "Espinhos de Gelo",
        "ativa",
        "Faz lanças de gelo brotarem do chão sob a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "mizore-fuyukuma",
    name: "Mizore Fuyukuma",
    class: "Defesa",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j("Agulha de Gelo", "comum", "Dispara um fragmento de gelo contra 1 inimigo, causando 70% do ataque."),
      j(
        "Canhão de Chakra",
        "ativa",
        "Descarrega o canhão da armadura sobre 1 inimigo, quebrando a guarda e causando 110% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "nadare-roga",
    name: "Nadare Rōga",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1190, 1268],
      [6, 1428, 1522],
    ],
    jutsus: [
      j("Agulha de Gelo", "comum", "Dispara um fragmento de gelo contra 1 inimigo, causando 70% do ataque."),
      j(
        "Baleia Branca de Um Chifre",
        "ativa",
        "Molda uma baleia de gelo que investe contra 1 inimigo, causando 110% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "lee-embriagado",
    name: "Lee Embriagado",
    class: "Ataque",
    stars: 6,
    levels: [[6, 1800, 1584]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j("Tigre Diurno", "ativa", "Um tigre veloz que acerta 1 alvo à sua frente, causando 180% do ataque."),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "certificado-de-nivel",
    material: true,
    name: "Certificado de Nível",
    class: "Defesa",
    stars: 5,
    levels: [[5, 125, 375]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Loja do Desafio/Extração de cartas da loja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "sushi",
    material: true,
    name: "Sushi",
    class: "Ataque",
    stars: 5,
    levels: [[5, 125, 375]],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "estatua-de-sapo-dourado",
    material: true,
    name: "Estátua de Sapo Dourado",
    class: "Equilíbrio",
    stars: 5,
    levels: [[5, 125, 375]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Evento de trocas",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "sushi-lendario",
    material: true,
    name: "Sushi Lendário",
    class: "Equilíbrio",
    stars: 6,
    levels: [[6, 150, 450]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    unobtainable: true,
  }),
  atlasCard({
    slug: "sapo-lendario",
    material: true,
    name: "Sapo Lendário",
    class: "Equilíbrio",
    stars: 6,
    levels: [[6, 150, 450]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Choro do Deus do Trovão",
        "ativa",
        "Produz um raio, atingindo todos os alvos da primeira fila com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Loja de eventos",
  }),
  atlasCard({
    slug: "niguiri",
    material: true,
    name: "Niguiri",
    class: "Equilíbrio",
    stars: 4,
    levels: [[4, 110, 330]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Evento de trocas",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "estatua-de-sapo-comum",
    material: true,
    name: "Estátua de Sapo Comum",
    class: "Equilíbrio",
    stars: 4,
    levels: [[4, 110, 330]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Evento de trocas",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "kabutowari",
    name: "Kabutowari",
    class: "Ataque",
    stars: 4,
    levels: [[4, 985, 1181]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j("Kamui", "ativa", "Acerta o inimigo com menor HP em outra dimensão, causando 100% do ataque."),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "kiba",
    name: "Kiba",
    class: "Ataque",
    stars: 4,
    levels: [[4, 985, 1181]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Choro do Deus do Trovão",
        "ativa",
        "Produz um raio, atingindo todos os alvos da primeira fila com 100% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "nuibari",
    name: "Nuibari",
    class: "Ataque",
    stars: 4,
    levels: [[4, 985, 1181]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j("Corte Samurai", "ativa", "Corte honrado que acerta o alvo com menor HP, causando 90% do ataque."),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "kurenai",
    name: "Kurenai",
    class: "Cura",
    stars: 4,
    levels: [[4, 1017, 1105]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    obtainedFrom: "Avanço ninja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "akatsuchi",
    name: "Akatsuchi",
    class: "Defesa",
    stars: 4,
    levels: [[4, 528, 2391]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "kurotsuchi",
    name: "Kurotsuchi",
    class: "Ataque",
    stars: 4,
    levels: [[4, 1092, 1116]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "choza-akimichi",
    name: "Chōza Akimichi",
    class: "Defesa",
    stars: 4,
    levels: [[4, 528, 2391]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Técnica do Tamanho Múltiplo",
        "ativa",
        "Expande as mãos a um tamanho gigante e golpeia 1 alvo à sua frente, causando 100% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "pain-caminho-preta",
    name: "Pain (Caminho Preta)",
    class: "Defesa",
    stars: 4,
    levels: [[4, 528, 2391]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Shinra Tensei",
        "ativa",
        "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "kinkaku",
    name: "Kinkaku",
    class: "Ataque",
    stars: 4,
    levels: [[4, 1092, 1116]],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Grande Aniquilação de Fogo",
        "ativa",
        "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com 80% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "pain-caminho-animal",
    name: "Pain (Caminho Animal)",
    class: "Ataque",
    stars: 4,
    levels: [[4, 1092, 1116]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "shikaku-nara",
    name: "Shikaku Nara",
    class: "Defesa",
    stars: 4,
    levels: [[4, 528, 2391]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Kagemane no Jutsu",
        "ativa",
        "A sombra se estende em lanças e prende 3 inimigos ao mesmo tempo, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "shibi-aburame",
    name: "Shibi Aburame",
    class: "Defesa",
    stars: 4,
    levels: [[4, 528, 2391]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Insetos Devastadores",
        "ativa",
        "Uma explosão de insetos que ataca 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "chojuro",
    name: "Chōjūrō",
    class: "Ataque",
    stars: 4,
    levels: [[4, 1092, 1116]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j("Onda Raivosa", "ativa", "Libera uma onda gigante, acertando todos os inimigos com 80% do ataque."),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "inoichi-yamanaka",
    name: "Inoichi Yamanaka",
    class: "Cura",
    stars: 4,
    levels: [[4, 946, 1344]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Confusão da Mente",
        "ativa",
        "Ao acertar o inimigo, causa 100% do ataque e o deixa confuso por 1 rodada, atacando um próprio aliado.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "suigetsu",
    name: "Suigetsu",
    class: "Ataque",
    stars: 4,
    levels: [[4, 1100, 1100]],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Projétil presa de Água",
        "ativa",
        "Uma tromba de água em forma de presa se forma sob os pés dos inimigos, atravessando todos os inimigos da última fila e causando 70% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "darui",
    name: "Darui",
    class: "Equilíbrio",
    stars: 4,
    levels: [[4, 871, 1580]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Choro do Deus do Trovão",
        "ativa",
        "Produz um raio, atingindo todos os alvos da primeira fila com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "ibiki",
    name: "Ibiki",
    class: "Defesa",
    stars: 3,
    levels: [[3, 510, 2366]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Shinra Tensei",
        "ativa",
        "Invoca um meteorito maciço que cobre todo o céu e cai na terra, causando 80% do ataque a todos os inimigos.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada 3-2, 3-4, 4-1, 6-4 e 16-2 / Elite caps. 3, 4, 6 e 16",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "zaku-abumi",
    name: "Zaku Abumi",
    class: "Equilíbrio",
    stars: 3,
    levels: [[3, 822, 1545]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada vários capítulos",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "ebisu",
    name: "Ebisu",
    class: "Equilíbrio",
    stars: 3,
    levels: [[3, 796, 1564]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Projétil presa de Água",
        "ativa",
        "Uma tromba de água em forma de presa se forma sob os pés dos inimigos, atravessando todos os inimigos da última fila e causando 70% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas / Jornada caps. 3, 5, 6 e 8 / Elite caps. 3, 5 e 8",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "dosu-kinuta",
    name: "Dosu Kinuta",
    class: "Defesa",
    stars: 3,
    levels: [[3, 528, 2252]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada vários capítulos",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "meizu",
    name: "Meizu",
    class: "Equilíbrio",
    stars: 3,
    levels: [[3, 810, 1563]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada caps. 2 e 20 / Elite caps. 2, 21, 22, 23 e 24",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "iruka",
    name: "Iruka",
    class: "Ataque",
    stars: 3,
    levels: [[3, 1044, 1177]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas / Jornada 3-4, 3-6 e 3-7",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "yoroi",
    name: "Yoroi",
    class: "Equilíbrio",
    stars: 3,
    levels: [[3, 818, 1586]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Dragão de Água",
        "ativa",
        "O Dragão de Água é disparado com precisão letal, atingindo 3 inimigos aleatórios com 70% do ataque, cortante e veloz como uma lâmina d'água.",
      ),
    ],
    obtainedFrom: "Jornada 4-5, 5-1, 5-2 e 6-1",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "baki",
    name: "Baki",
    class: "Defesa",
    stars: 3,
    levels: [[3, 499, 2260]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada 5-8 e 6-2",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "gozu",
    name: "Gozu",
    class: "Equilíbrio",
    stars: 3,
    levels: [[3, 822, 1608]],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Maré da Imperatriz",
        "ativa",
        "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo 100% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "anko-mitarashi",
    name: "Anko Mitarashi",
    class: "Ataque",
    stars: 3,
    levels: [[3, 1032, 1055]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 95% do ataque e reduzindo o ataque deles em 10% por 2 rodadas.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "mizuki",
    name: "Mizuki",
    class: "Ataque",
    stars: 3,
    levels: [[3, 1021, 1161]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Lanças de fogo",
        "ativa",
        "Lança bolas de fogo que acertam até 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada 1-10",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "ninja-anbu",
    name: "Ninja Anbu",
    class: "Defesa",
    stars: 2,
    levels: [[2, 461, 2180]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j("Onda Raivosa", "ativa", "Libera uma onda gigante, acertando todos os inimigos com 80% do ataque."),
    ],
    obtainedFrom: "Avanço ninja / Jornada vários capítulos",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "izumo-kamizuki",
    name: "Izumo Kamizuki",
    class: "Defesa",
    stars: 2,
    levels: [[2, 485, 2251]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Destruição de Partículas",
        "ativa",
        "Avança até o centro do campo e ergue uma muralha de rochas sobre a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada caps. 1, 3, 5 e 13 / Elite caps. 1, 3, 5, 13 e 14",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "zetsu-espiral",
    name: "Zetsu Espiral",
    class: "Ataque",
    stars: 2,
    levels: [[2, 955, 1109]],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j("Onda Raivosa", "ativa", "Libera uma onda gigante, acertando todos os inimigos com 80% do ataque."),
    ],
    obtainedFrom: "Avanço ninja / Jornada vários capítulos / Elite caps. 18, 19, 21, 22, 23 e 24",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "shiro-zetsu",
    name: "Shiro Zetsu",
    class: "Cura",
    stars: 2,
    levels: [[2, 869, 1228]],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada vários capítulos / Elite caps. 18, 19, 21, 22, 23 e 24",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "udon",
    name: "Udon",
    class: "Ataque",
    stars: 2,
    levels: [[2, 1000, 2000]],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Fogos Espirais",
        "ativa",
        "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas / Jornada 3-5 / Elite caps. 1 e 3",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "hayate-gekko",
    name: "Hayate Gekko",
    class: "Ataque",
    stars: 2,
    levels: [[2, 1020, 1006]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Grande Aniquilação de Fogo",
        "ativa",
        "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "kotetsu-hagane",
    name: "Kotetsu Hagane",
    class: "Ataque",
    stars: 2,
    levels: [[2, 1048, 1095]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Fogos Espirais",
        "ativa",
        "Bolas de fogo moldadas para queimar os inimigos da linha de trás, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada vários capítulos",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "moegi",
    name: "Moegi",
    class: "Cura",
    stars: 2,
    levels: [[2, 770, 1400]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas / Jornada 3-3 e 3-5 / Elite caps. 1 e 3",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "konohamaru",
    name: "Konohamaru",
    class: "Ataque",
    stars: 2,
    levels: [[2, 756, 2000]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Rasengan",
        "ativa",
        "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas / Jornada 3-3, 3-5, 3-6 e 16-4 / Elite caps. 1, 3 e 16",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "zori",
    name: "Zōri",
    class: "Cura",
    stars: 2,
    levels: [[2, 846, 1204]],
    jutsus: [
      j(
        "Técnica curativa",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Jornada cap. 2",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "waraji",
    name: "Waraji",
    class: "Ataque",
    stars: 2,
    levels: [[2, 1045, 1100]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada 2-2, 2-3, 2-4, 2-6 e 2-8 / Elite cap. 2",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "fujin-e-raijin",
    name: "Fūjin e Raijin",
    class: "Defesa",
    stars: 2,
    levels: [[2, 497, 2181]],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "aoba-yamashiro",
    name: "Aoba Yamashiro",
    class: "Cura",
    stars: 2,
    levels: [[2, 820, 1212]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    obtainedFrom: "Jornada caps. 7 e 16 / Elite caps. 7, 16 e 17",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "raido-namiashi",
    name: "Raidō Namiashi",
    class: "Ataque",
    stars: 2,
    levels: [[2, 988, 1131]],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Bola de Lava do Quatro-Caudas",
        "ativa",
        "Envolto no chakra do Quatro-Caudas, comprime lava numa esfera incandescente e a dispara contra a coluna à frente, atingindo até 2 inimigos com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada caps. 5, 6, 7 e 11",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "genma-shiranui",
    name: "Genma Shiranui",
    class: "Ataque",
    stars: 2,
    levels: [[2, 1041, 1139]],
    jutsus: [
      j(
        "Bola de Fogo",
        "comum",
        "Concentra chakra de fogo e dispara uma bola incandescente que explode em 1 alvo à sua frente, causando 70% do ataque.",
      ),
      j(
        "Lanças de fogo",
        "ativa",
        "Lança bolas de fogo que acertam até 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada caps. 6, 7, 11 e 16 / Elite caps. 7, 11, 12, 15, 16 e 17",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "shigure",
    name: "Shigure",
    class: "Ataque",
    stars: 2,
    levels: [[2, 986, 1040]],
    jutsus: [
      j(
        "Bala de Água",
        "comum",
        "Uma lança líquida é disparada com precisão, atingindo 1 inimigo à frente e causando 70% do ataque.",
      ),
      j(
        "Maré da Imperatriz",
        "ativa",
        "A maré segue o comando de sua mão. A linha de frente se dobra sob a força fluida, como muralhas tomadas pela ascensão da água, recebendo 100% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada cap. 17 / Elite caps. 17 e 18",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "midare",
    name: "Midare",
    class: "Cura",
    stars: 2,
    levels: [[2, 860, 1222]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    obtainedFrom: "Avanço ninja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "maki",
    name: "Maki",
    class: "Cura",
    stars: 2,
    levels: [[2, 846, 1246]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
    obtainedFrom: "Avanço ninja / Jornada 11-3 e 11-5 / Elite 11-1, 11-4, 11-5 e 11-6",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "oboro",
    name: "Oboro",
    class: "Ataque",
    stars: 2,
    levels: [[2, 993, 1015]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    obtainedFrom: "Avanço ninja",
    noSetBonus: true,
  }),
  atlasCard({
    slug: "chuva-genin-de-ataque",
    name: "Chuva Genin de Ataque",
    class: "Ataque",
    stars: 2,
    levels: [[2, 993, 1015]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "shinobi-som-de-ataque",
    name: "Shinobi Som de Ataque",
    class: "Ataque",
    stars: 2,
    levels: [[2, 993, 1015]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "areia-nukenin-de-ataque",
    name: "Areia Nukenin de Ataque",
    class: "Ataque",
    stars: 2,
    levels: [[2, 993, 1015]],
    jutsus: [
      j(
        "Rajada de Shurikens",
        "comum",
        "Lança shurikens para frente, acertando 1 alvo e causando 70% do ataque.",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "saqueador-de-defesa",
    name: "Saqueador de Defesa",
    class: "Defesa",
    stars: 2,
    levels: [[2, 480, 2174]],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Kagemane no Jutsu",
        "ativa",
        "A sombra se estende em lanças e prende 3 inimigos ao mesmo tempo, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "saqueador-de-ataque",
    name: "Saqueador de Ataque",
    class: "Ataque",
    stars: 2,
    levels: [[2, 993, 1015]],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  atlasCard({
    slug: "saqueador-de-cura",
    name: "Saqueador de Cura",
    class: "Cura",
    stars: 2,
    levels: [[2, 860, 1222]],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    noSetBonus: true,
    unobtainable: true,
  }),
  // Cartas conferidas no Atlas do jogo em 06/12/2026 (captura de tela de cada estrela, lida por OCR e
  // conferida à mão nos valores duvidosos). Estas cartas só tinham os atributos base do catálogo.
  // Todas as estrelas do Atlas aparecem aqui; "Obter caminho" só entra quando a ficha o mostra.
  atlasCard({
    slug: "anko-de-natal",
    updatedAt: "2026-12-06",
    name: "Anko de Natal",
    class: "Ataque",
    stars: 5,
    levels: [
      [5, 1365, 1396],
      [6, 1638, 1675],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 95% do ataque e reduzindo o ataque deles em 10% por 2 rodadas.",
      ),
    ],
  }),
  atlasCard({
    slug: "chiyo",
    updatedAt: "2026-12-06",
    name: "Chiyo",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 620, 1696],
      [5, 705, 1927],
      [6, 846, 2313],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Marionete",
        "ativa",
        "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
  }),
  atlasCard({
    slug: "danzo",
    updatedAt: "2026-12-06",
    name: "Danzo",
    class: "Defesa",
    stars: 4,
    levels: [
      [4, 279, 2772],
      [5, 317, 3150],
      [6, 381, 3780],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Tornado Cortante",
        "ativa",
        "Cria um poderoso tornado de vento que atinge todos os inimigos, causando 80% do ataque em cada um.",
      ),
    ],
  }),
  atlasCard({
    slug: "guy",
    updatedAt: "2026-12-06",
    name: "Guy",
    class: "Ataque",
    stars: 4,
    levels: [
      [4, 1049, 1157],
      [5, 1192, 1315],
      [6, 1431, 1578],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j("Tigre Diurno", "ativa", "Um tigre veloz que acerta 1 alvo à sua frente, causando 180% do ataque."),
    ],
  }),
  atlasCard({
    slug: "haku",
    updatedAt: "2026-12-06",
    name: "Haku",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 706, 1685],
      [5, 802, 1915],
      [6, 963, 2298],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Dragão de Água",
        "ativa",
        "O Dragão de Água é disparado com precisão letal, atingindo 3 inimigos aleatórios com 70% do ataque, cortante e veloz como uma lâmina d'água.",
      ),
    ],
  }),
  atlasCard({
    slug: "hidan",
    updatedAt: "2026-12-06",
    name: "Hidan",
    class: "Defesa",
    stars: 4,
    levels: [
      [4, 387, 2255],
      [5, 440, 2562],
      [6, 528, 3075],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Preço da Maldição",
        "ativa",
        "Utiliza o sangue do adversário como forma de lançar uma maldição. Causa graves danos a um alvo: 100% do ataque.",
      ),
    ],
  }),
  atlasCard({
    slug: "hiruzen",
    updatedAt: "2026-12-06",
    name: "Hiruzen",
    class: "Defesa",
    stars: 4,
    levels: [
      [4, 502, 2392],
      [5, 571, 2718],
      [6, 685, 3262],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Grande Aniquilação de Fogo",
        "ativa",
        "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com 80% do ataque.",
      ),
    ],
  }),
  atlasCard({
    slug: "jirobo",
    updatedAt: "2026-12-06",
    name: "Jirobo",
    class: "Defesa",
    stars: 3,
    levels: [
      [3, 263, 2082],
      [4, 278, 2202],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
    noSetBonus: true,
  }),
  atlasCard({
    slug: "jugo",
    updatedAt: "2026-12-06",
    name: "Jugo",
    class: "Defesa",
    stars: 4,
    levels: [
      [4, 313, 2381],
      [5, 356, 2706],
      [6, 427, 3247],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Pedregulho",
        "ativa",
        "Lança uma palma de pedregulho, acertando 1 alvo à sua frente com 100% do ataque.",
      ),
    ],
  }),
  atlasCard({
    slug: "kabuto",
    updatedAt: "2026-12-06",
    name: "Kabuto",
    class: "Cura",
    stars: 4,
    levels: [
      [4, 924, 1402],
      [5, 1050, 1593],
      [6, 1260, 1912],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      ),
    ],
  }),
  atlasCard({
    slug: "kakashi",
    updatedAt: "2026-12-06",
    name: "Kakashi",
    class: "Ataque",
    stars: 4,
    levels: [
      [4, 985, 1181],
      [5, 1120, 1342],
      [6, 1344, 1611],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j("Kamui", "ativa", "Acerta o inimigo com menor HP em outra dimensão, causando 100% do ataque."),
    ],
  }),
  atlasCard({
    slug: "kakuzu",
    updatedAt: "2026-12-06",
    name: "Kakuzu",
    class: "Ataque",
    stars: 4,
    levels: [
      [4, 1080, 1314],
      [5, 1227, 1493],
      [6, 1473, 1792],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Grande Aniquilação de Fogo",
        "ativa",
        "Expele uma muralha de chamas que varre o campo, atingindo todos os inimigos com 80% do ataque.",
      ),
    ],
  }),
  atlasCard({
    slug: "kankuro",
    updatedAt: "2026-12-06",
    name: "Kankuro",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 611, 2024],
      [5, 695, 2300],
      [6, 834, 2760],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Marionete",
        "ativa",
        "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
    obtainedFrom: "Jornada dos Garotos",
  }),
  atlasCard({
    slug: "kidomaru",
    updatedAt: "2026-12-06",
    name: "Kidomaru",
    class: "Equilíbrio",
    stars: 3,
    levels: [
      [3, 1040, 1560],
      [4, 1100, 1650],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Esfera Espiral",
        "ativa",
        "Uma explosão que acerta 3 alvos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
    noSetBonus: true,
  }),
  atlasCard({
    slug: "killer-bee",
    updatedAt: "2026-12-06",
    name: "Killer Bee",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 863, 2051],
      [5, 981, 2331],
      [6, 1177, 2797],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Lariat Relâmpago",
        "ativa",
        "Arranca na velocidade do raio, freia junto do alvo e o atravessa com o lariat, causando 100% do ataque.",
      ),
    ],
    obtainedFrom: "Avanço ninja / loja de cartas",
  }),
  atlasCard({
    slug: "kimimaro",
    updatedAt: "2026-12-06",
    name: "Kimimaro",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 1100, 1650],
      [5, 1250, 1875],
      [6, 1500, 2250],
    ],
    jutsus: [
      j(
        "Estilhaço de Osso",
        "comum",
        "Um osso é lançado como uma adaga, atingindo o inimigo à sua frente e causando 70% do ataque.",
      ),
      j(
        "Ossos Devastadores",
        "ativa",
        "Lanças ósseas emergem do chão, perfurando todos os inimigos da linha de trás e causando 60% do ataque em cada um.",
      ),
    ],
  }),
  atlasCard({
    slug: "minato-namikaze",
    updatedAt: "2026-12-06",
    name: "Minato Namikaze",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 717, 1696],
      [5, 815, 1927],
      [6, 978, 2313],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Rasengan",
        "ativa",
        "Faz o chakra se concentrar na mão, fluindo sem parar em todas as direções, e o comprime em uma bola que atinge um único alvo à sua frente, causando 70% do ataque.",
      ),
    ],
    obtainedFrom: "Loja de cartas",
  }),
  atlasCard({
    slug: "obito-uchiha",
    updatedAt: "2026-12-06",
    name: "Obito Uchiha",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 717, 1711],
      [5, 815, 1945],
      [6, 978, 2334],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j("Kamui", "ativa", "Acerta o inimigo com menor HP em outra dimensão, causando 100% do ataque."),
    ],
  }),
  atlasCard({
    slug: "orochimaru",
    updatedAt: "2026-12-06",
    name: "Orochimaru",
    class: "Ataque",
    stars: 4,
    levels: [
      [4, 988, 1251],
      [5, 1123, 1422],
      [6, 1348, 1707],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Caminho da serpente",
        "ativa",
        "Rajada de serpentes que acerta 2 inimigos aleatórios, causando 100% do ataque em cada um.",
      ),
    ],
  }),
  atlasCard({
    slug: "sakon",
    updatedAt: "2026-12-06",
    name: "Sakon",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 1100, 1650],
      [5, 1250, 1875],
      [6, 1500, 2250],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
  }),
  atlasCard({
    slug: "sasori",
    updatedAt: "2026-12-06",
    name: "Sasori",
    class: "Equilíbrio",
    stars: 4,
    levels: [
      [4, 939, 2038],
      [5, 1067, 2316],
      [6, 1281, 2779],
    ],
    jutsus: [
      j(
        "Folha Explosiva",
        "comum",
        "Uma explosão capaz de mudar tudo, causando 70% do ataque no inimigo à sua frente!",
      ),
      j(
        "Marionete",
        "ativa",
        "O fogo que nunca se apaga, moldado pela vontade divina, atinge a linha da frente inimiga, causando 100% do ataque em cada inimigo.",
      ),
    ],
  }),
  atlasCard({
    slug: "shizune",
    updatedAt: "2026-12-06",
    name: "Shizune",
    class: "Cura",
    stars: 4,
    levels: [
      [4, 984, 1133],
      [5, 1118, 1287],
      [6, 1342, 1545],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Técnica curativa",
        "ativa",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 110% do ataque e recuperar sua energia vital.",
      ),
    ],
  }),
  atlasCard({
    slug: "tayuya",
    updatedAt: "2026-12-06",
    name: "Tayuya",
    class: "Cura",
    stars: 4,
    levels: [
      [4, 946, 1320],
      [5, 1075, 1500],
      [6, 1290, 1800],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Essência Vital",
        "ativa",
        "Concentra o poder da vida nos 3 aliados com menor porcentagem de HP, curando 50% do ataque em cada um.",
      ),
    ],
  }),
  atlasCard({
    slug: "tsunade",
    updatedAt: "2026-12-06",
    name: "Tsunade",
    class: "Cura",
    stars: 4,
    levels: [
      [4, 935, 1386],
      [5, 1062, 1575],
      [6, 1275, 1890],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
  }),
  atlasCard({
    slug: "gaara",
    updatedAt: "2026-12-06",
    name: "Gaara",
    class: "Equilíbrio",
    stars: 2,
    levels: [
      [2, 756, 1563],
      [3, 786, 1625],
      [4, 831, 1719],
      [5, 945, 1953],
      [6, 1134, 2344],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j("Área do Deserto", "ativa", "Uma explosão que acerta o alvo mais próximo, causando 70% do ataque!"),
    ],
    obtainedFrom: "Jornada dos Garotos Sábios",
  }),
  atlasCard({
    slug: "kiba-inuzuka",
    updatedAt: "2026-12-06",
    name: "Kiba Inuzuka",
    class: "Ataque",
    stars: 2,
    levels: [
      [2, 995, 1063],
      [3, 1034, 1105],
      [4, 1094, 1169],
      [5, 1243, 1328],
      [6, 1492, 1594],
    ],
    jutsus: [
      j(
        "Investida Direta",
        "comum",
        "Avança contra o adversário, acertando um golpe direto que causa 70% do ataque.",
      ),
      j(
        "Presa sobre Presa",
        "ativa",
        "Ataque combinado com Akamaru resultando em um grande impacto em coluna, acertando até 2 inimigos da mesma coluna com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada dos Garotos",
  }),
  atlasCard({
    slug: "neji-hyuga",
    updatedAt: "2026-12-06",
    name: "Neji Hyuga",
    class: "Equilíbrio",
    stars: 2,
    levels: [
      [2, 654, 1458],
      [3, 680, 1516],
      [4, 719, 1603],
      [5, 817, 1822],
      [6, 981, 2187],
    ],
    jutsus: [
      j("Kunai", "comum", "Lança uma Kunai, acertando o adversário e causando 70% do ataque."),
      j(
        "Parede de Fogo",
        "ativa",
        "8 Trigramas do clã Hyuga, passados de geração para geração, acertando todos os inimigos com 80% do ataque.",
      ),
    ],
    obtainedFrom: "Jornada dos Garotos Sábios",
  }),
  atlasCard({
    slug: "hinata",
    updatedAt: "2026-12-06",
    name: "Hinata",
    class: "Cura",
    stars: 2,
    levels: [
      [2, 920, 1000],
      [3, 956, 1040],
      [4, 1012, 1100],
      [5, 1150, 1250],
      [6, 1380, 1500],
    ],
    jutsus: [
      j(
        "Essência",
        "comum",
        "Utiliza chakra para curar os ferimentos do aliado com menor HP em 90% do ataque e recuperar sua energia vital.",
      ),
      j(
        "Bênção Vital",
        "ativa",
        "Onde a energia flui, a esperança renasce. Libera uma onda de energia restauradora, curando todos os aliados em 50% do ataque e renovando suas forças no campo de batalha.",
      ),
    ],
    obtainedFrom: "Jornada das Garotas",
  }),
];
