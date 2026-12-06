import type { DataConflict, Stars } from "@/types/wiki";

/*
 * Decisões tomadas quando a ficha vista no jogo e o catálogo extraído do APK divergem
 * (aprovadas em 05/12/2026). A regra geral está em src/lib/repository: valor observado no jogo
 * tem prioridade, e o catálogo completa o que falta. Aqui ficam só as exceções e os conflitos
 * que não dá para detectar automaticamente.
 */

export interface CardDecision {
  /** Mantém a origem escrita na wiki, mais completa que a do catálogo. */
  keepObservedSource?: boolean;
  /** Estrela inicial a usar no lugar da observada. */
  stars?: Stars;
}

export const cardDecisions: Record<string, CardDecision> = {
  "zetsu-espiral": { keepObservedSource: true },
  "shiro-zetsu": { keepObservedSource: true },
  // A gravação só mostrou a carta em 6★; o catálogo diz que ela começa em 5★.
  "lee-embriagado": { stars: 5 },
};

/** Conflitos descritos à mão. Os detectáveis (status, runas, nomes de jutsu) são montados no repositório. */
export const manualConflicts: DataConflict[] = [
  {
    topic: "Classe do Zetsu",
    description:
      "A ficha do jogo mostra Zetsu como carta de Cura, com o adicional do conjunto de Cura (6★: HP +1.845). O catálogo o registra como Equilíbrio (6★: Ataque +575). Os jutsus são de cura nos dois.",
    resolution: "A wiki mantém Cura, como a ficha mostra.",
    affects: [{ name: "Zetsu", href: "/cartas/zetsu/" }],
  },
  {
    topic: "Estrela inicial do Lee",
    description:
      "O Atlas mostra Lee de 2★ a 6★, com os status de cada estrela. O catálogo diz que ele começa em 3★.",
    resolution: "A wiki mantém 2★, como o Atlas mostra.",
    affects: [{ name: "Lee", href: "/cartas/lee/" }],
  },
  {
    topic: "Estrela inicial de Gaara, Kiba, Neji, Jirobo e Kidomaru",
    description:
      "O Atlas mostra Gaara, Kiba e Neji desde 2★ (o catálogo diz 3★) e Jirobo e Kidomaru desde 3★ (o catálogo diz 4★), cada uma com os status que a ficha traz.",
    resolution: "Como no Lee, a wiki mantém a estrela que o Atlas mostra.",
    affects: [
      { name: "Gaara", href: "/cartas/gaara/" },
      { name: "Kiba Inuzuka", href: "/cartas/kiba-inuzuka/" },
      { name: "Neji Hyuga", href: "/cartas/neji-hyuga/" },
      { name: "Jirobo", href: "/cartas/jirobo/" },
      { name: "Kidomaru", href: "/cartas/kidomaru/" },
    ],
  },
  {
    topic: "Rebalanceamento 3.2.0 do jogo",
    description:
      "Em 06/12/2026 o jogo exibia um anúncio da atualização 3.2.0: as batalhas estão sendo rebalanceadas em todos os servidores (atributos, dano das especiais e cura, personagem por personagem), a descrição das habilidades passa a mostrar o valor exato de cada ninja, e a previsão é terminar até 07/12/2026, com alguns valores ainda podendo mudar.",
    resolution:
      "Os status e textos de jutsu da wiki foram lidos antes de o balanceamento terminar. Vale reconferir no jogo depois de 07/12/2026.",
    affects: [{ name: "Cartas", href: "/cartas/" }],
  },
  {
    topic: "Estrela inicial do Lee Embriagado",
    description: "A gravação do Atlas só mostrou Lee Embriagado em 6★. O catálogo diz que ele começa em 5★.",
    resolution: "A wiki usa 5★ do catálogo. Os status em 5★ ficam a confirmar.",
    affects: [{ name: "Lee Embriagado", href: "/cartas/lee-embriagado/" }],
  },
  {
    topic: "Ordem dos jutsus do Itachi Halloween",
    description:
      "Na ficha vista no jogo, Amaterasu é a habilidade comum e Izanagi a ativa. No catálogo é o contrário: Izanagi é a básica e Amaterasu a especial.",
    resolution: "A wiki mantém a ordem da ficha. Vale reconferir no jogo.",
    affects: [{ name: "Itachi Halloween", href: "/cartas/itachi-halloween/" }],
  },
  {
    topic: "Certificado de Nível: item ou carta",
    description:
      "A wiki tratava o Certificado de Nível como item. No catálogo ele é uma carta de material, e o único item com esse nome é o fragmento dela.",
    resolution:
      "A evolução de 4★+2 para 5★ aponta para a carta. A página do item passou a ser a do fragmento.",
    affects: [
      { name: "Certificado de Nível (carta)", href: "/cartas/certificado-de-nivel/" },
      { name: "Certificado de Nível (fragmento)", href: "/itens/certificado-de-nivel/" },
      { name: "Guia de melhoria de cartas", href: "/guias/melhoria-de-cartas/" },
    ],
  },
  {
    topic: "Origem do Zetsu Espiral e do Shiro Zetsu",
    description:
      "A wiki registrou também os capítulos 18, 19, 21, 22, 23 e 24 da Jornada Elite, que o catálogo não lista.",
    resolution: "A wiki mantém o texto mais completo, visto no jogo.",
    affects: [
      { name: "Zetsu Espiral", href: "/cartas/zetsu-espiral/" },
      { name: "Shiro Zetsu", href: "/cartas/shiro-zetsu/" },
    ],
  },
  {
    topic: "Cartas indisponíveis com origem no catálogo",
    description:
      "A ficha destas cartas não mostra “Obter caminho”, mas o catálogo traz uma origem para elas.",
    resolution: "A wiki mostra a origem do catálogo e mantém a carta marcada como indisponível na ficha.",
    affects: [
      { name: "Suigetsu Hidrificação", href: "/cartas/suigetsu-hidrificacao/" },
      { name: "Saqueador de Defesa", href: "/cartas/saqueador-de-defesa/" },
      { name: "Saqueador de Ataque", href: "/cartas/saqueador-de-ataque/" },
      { name: "Saqueador de Cura", href: "/cartas/saqueador-de-cura/" },
    ],
  },
];
