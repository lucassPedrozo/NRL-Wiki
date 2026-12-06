/**
 * Glossário da wiki: termos do jogo e sinais usados nas páginas, em linguagem simples.
 * Cada definição repete só o que já está confirmado nos guias e nos dados; o que ainda
 * depende de verificação fica na página /a-confirmar/.
 *
 * As mesmas definições aparecem na página /glossario/ e nas dicas (?) ao lado dos termos.
 */

export interface GlossaryTerm {
  term: string;
  /** Explicação curta, usada nas dicas. */
  short: string;
  /** Complemento mostrado só na página do glossário. */
  more?: string;
  /** Página para saber mais. */
  href?: string;
}

export interface GlossaryGroup {
  title: string;
  terms: Record<string, GlossaryTerm>;
}

export const GLOSSARY = {
  cartas: {
    title: "Cartas e evolução",
    terms: {
      carta: {
        term: "Carta",
        short: "Um personagem da sua equipe. Cada carta tem classe, raridade, Ataque, HP e jutsus.",
        href: "/cartas/",
      },
      raridade: {
        term: "Raridade (estrelas ★)",
        short:
          "O nível de raridade da carta ou do equipamento, de 1★ a 6★. Quanto mais estrelas, mais forte.",
        more: "Cada raridade tem uma cor fixa em toda a wiki, então dá para reconhecer a raridade de longe.",
      },
      "raridade-inicial": {
        term: "Raridade inicial",
        short: "A estrela com que a carta chega quando você a obtém.",
      },
      "estrela-maxima": {
        term: "Estrela máxima",
        short: "A estrela mais alta que a carta alcança evoluindo. As cartas registradas chegam a 6★.",
      },
      reforco: {
        term: "Reforço (+1, +2, +3)",
        short:
          "Estágios dentro da mesma estrela, como 5★+1 e 5★+2. Cada reforço consome cópias do mesmo personagem.",
        href: "/guias/melhoria-de-cartas/",
      },
      "nivel-maximo": {
        term: "Nível máximo",
        short:
          "Até que nível a carta pode subir naquela estrela: 10 em 2★, 30 em 3★, 60 em 4★, 100 em 5★ e 160 em 6★.",
      },
      classe: {
        term: "Classe",
        short: "O tipo da carta mostrado no jogo: Ataque, Defesa, Cura, Equilíbrio ou Híbrido.",
      },
      ataque: {
        term: "Ataque",
        short:
          "Quanto dano a carta causa. A wiki mostra o valor no nível 1 de cada estrela, como o Atlas do jogo.",
      },
      hp: {
        term: "HP",
        short:
          "A vida da carta: quanto dano ela aguenta antes de cair. Também é o valor no nível 1 de cada estrela.",
      },
      "ataque-hp": {
        term: "Ataque + HP",
        short:
          "Soma do Ataque com o HP. Não é um status do jogo: a wiki usa essa soma só para ordenar e comparar cartas de um jeito rápido.",
      },
      "adicional-conjunto": {
        term: "Adicional do conjunto",
        short:
          "Bônus extra de Ataque ou HP que a carta ganha em 5★+1, 5★+2, 5★+3 e 6★. Ligue a opção para somar esse bônus aos números.",
        more: "Só vale com 3 peças de equipamento da mesma raridade na carta. Nas cartas registradas, o valor do bônus depende só da classe da carta.",
      },
      "status-em": {
        term: "Status em (estrela)",
        short:
          "Escolhe em qual estrela os números aparecem. “Máx.” mostra cada carta na estrela mais alta registrada.",
      },
      material: {
        term: "Carta de material",
        short: "Carta usada só para evoluir outras cartas, como Sushi e Estátua de Sapo.",
      },
      indisponivel: {
        term: "Indisponível",
        short: "A ficha da carta no jogo não mostra como obtê-la, então hoje ela não pode ser conseguida.",
      },
      atlas: {
        term: "Atlas",
        short:
          "O catálogo de cartas dentro do jogo. É de lá que vêm os status por estrela mostrados na wiki.",
      },
      catalogo: {
        term: "Catálogo do jogo",
        short:
          "Os dados extraídos do aplicativo do jogo (APK): personagens, equipamentos, itens, runas, bijuus e pets. Quando o catálogo e o que se vê no jogo divergem, a wiki registra o conflito em “A confirmar”.",
        href: "/a-confirmar/#conflitos",
      },
      "atributos-base": {
        term: "Atributos base",
        short:
          "Os atributos do personagem no catálogo do jogo. Não são os valores de uma estrela específica: os status por estrela são os vistos no Atlas.",
      },
      invocacao: {
        term: "Na invocação",
        short: "Se o personagem está no grupo de invocação do catálogo do jogo.",
      },
      fragmento: {
        term: "Fragmento",
        short:
          "Fragmento de personagem. O catálogo informa onde cai e quantos fragmentos e quanta prata a síntese pede.",
      },
    },
  },
  atributos: {
    title: "Atributos de combate",
    terms: {
      armadura: {
        term: "Armadura",
        short:
          "Diminui o dano recebido. Texto da runa no jogo: “aumentar a armadura, diminuindo o dano recebido”.",
        href: "/runas/armadura/",
      },
      penetracao: {
        term: "Penetração",
        short:
          "Reduz a armadura do alvo, aumentando o dano que ele recebe. No catálogo do jogo, o campo se chama armorBreak; a runa com esse efeito se chama Penetração (SEP).",
        href: "/runas/penetracao/",
      },
      "chance-critico": {
        term: "Chance de crítico",
        short: "Chance de causar um golpe crítico. Também aparece como CRÍ.",
        href: "/runas/critico/",
      },
      "dano-critico": {
        term: "Dano crítico",
        short: "Multiplicador do golpe crítico no catálogo do jogo (1,7 aparece como 170%).",
      },
      durabilidade: {
        term: "Durabilidade",
        short:
          "Também aparece como Tenacidade ou RES. Texto da runa no jogo: “diminui a chance de causar um golpe crítico”.",
        href: "/runas/durabilidade/",
      },
      evasao: {
        term: "Evasão",
        short: "Quanto maior a evasão, maior a chance de esquivar de golpes.",
        href: "/runas/evasao/",
      },
      precisao: {
        term: "Precisão",
        short: "Aumenta a chance de acerto em ataques contra o inimigo.",
        href: "/runas/precisao/",
      },
      "bonus-cura": {
        term: "Bônus de cura",
        short:
          "Campo cured do catálogo do jogo. Só a carta Hagoromo (25) e o equipamento Bolsa de Perna (+1) têm valor. O efeito exato está a confirmar.",
        href: "/a-confirmar/",
      },
    },
  },
  combate: {
    title: "Batalha",
    terms: {
      jutsu: {
        term: "Jutsu",
        short: "Uma habilidade da carta. Pode ser comum, ativa, passiva ou combo.",
        href: "/guias/formacao-e-combate/",
      },
      "jutsu-ativo": {
        term: "Habilidade ativa",
        short: "Jutsu usado no turno da carta, normalmente com custo de chakra.",
      },
      passiva: {
        term: "Passiva",
        short: "Jutsu que funciona sozinho, sem ação e sem custo.",
      },
      combo: {
        term: "Combo",
        short: "Jutsu ativado quando outro aliado cumpre uma condição no mesmo turno.",
      },
      formacao: {
        term: "Formação",
        short:
          "Onde ficam as 5 cartas da equipe: um campo de 2 filas com 3 posições cada, com uma posição vazia. A fila da frente recebe a maior parte dos ataques; a de trás fica mais protegida.",
        href: "/guias/formacao-e-combate/",
      },
      bijuu: {
        term: "Bijuu",
        short:
          "Uma invocação. No início da batalha dá um bônus a toda a equipe e, quando a fúria enche, ataca sozinha.",
        href: "/bijuus/",
      },
      furia: {
        term: "Fúria",
        short: "Medidor da bijuu que enche durante a batalha. Cheio, a bijuu solta o ataque de fúria.",
      },
    },
  },
  equipamentos: {
    title: "Equipamentos, runas e itens",
    terms: {
      equipamento: {
        term: "Equipamento",
        short: "Peça que soma bônus aos status da carta. Cada carta tem 3 slots, e as peças vão de 1★ a 6★.",
        href: "/equipamentos/",
      },
      slot: {
        term: "Slot",
        short:
          "Cada um dos 3 espaços de equipamento de uma carta. No catálogo, as peças são arma, armadura ou bandana.",
      },
      set: {
        term: "Set de equipamento",
        short:
          "Grupo de 3 peças da mesma raridade, uma por slot. Com as 3 equipadas, a carta ganha o próprio adicional do conjunto.",
        href: "/equipamentos/sets/",
      },
      runa: {
        term: "Runa",
        short: "Aumenta um atributo. Há 7 runas, e cada uma vai do nível 1 ao 10.",
        href: "/runas/",
      },
      fusao: {
        term: "Fusão",
        short: "Juntar runas do mesmo nível para formar 1 runa do nível seguinte.",
        href: "/runas/",
      },
      item: {
        term: "Item",
        short: "Materiais de evolução, moedas, consumíveis e fragmentos usados na progressão.",
        href: "/itens/",
      },
      pet: {
        term: "Pet de batalha",
        short: "Companheiro com descrição e velocidade próprias no catálogo do jogo.",
        href: "/pets/",
      },
      promocao: {
        term: "Promoção de pet",
        short:
          "Níveis de promoção do pet. Cada nível pede uma velocidade mínima e Pedras de promoção e dá redução de dano, precisão ou durabilidade.",
        href: "/pets/#promocao",
      },
    },
  },
  wiki: {
    title: "Sinais da wiki",
    terms: {
      "a-confirmar": {
        term: "a confirmar",
        short:
          "A informação ainda não foi verificada no jogo. Em vez de inventar um número, a wiki marca o espaço e lista tudo em “A confirmar”.",
        href: "/a-confirmar/",
      },
      "em-desenvolvimento": {
        term: "Em desenvolvimento",
        short:
          "Seção que ainda não foi mapeada no jogo. A wiki não inventa nomes nem valores: o conteúdo entra quando for confirmado.",
        href: "/a-confirmar/",
      },
      aproximado: {
        term: "≈ Aproximado",
        short:
          "Valor estimado a partir de outros dados conhecidos, ainda não visto no jogo. Aparece em itálico com o sinal ≈.",
      },
    },
  },
} satisfies Record<string, GlossaryGroup>;

type Groups = typeof GLOSSARY;
export type GlossaryKey = { [G in keyof Groups]: keyof Groups[G]["terms"] }[keyof Groups];

const flat = Object.values(GLOSSARY).reduce<Record<string, GlossaryTerm>>(
  (all, group) => Object.assign(all, group.terms),
  {},
);

export function glossaryTerm(key: GlossaryKey): GlossaryTerm {
  return flat[key as string]!;
}
