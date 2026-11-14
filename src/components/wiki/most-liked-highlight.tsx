"use client";

import { useLikes } from "@/lib/likes";
import { type HighlightCard, HighlightPlaceholder, HighlightTile } from "./highlight-tile";

const LABEL = "Mais curtida";

/**
 * Destaque da carta com mais curtidas. As curtidas chegam depois do carregamento da página,
 * então o espaço do cartão fica reservado desde o início para o layout não pular.
 */
export function MostLikedHighlight({ cards }: { cards: HighlightCard[] }) {
  const { status, counts } = useLikes();

  if (status === "loading") {
    return <HighlightPlaceholder loading label={LABEL} title="Carregando curtidas…" text="Um instante." />;
  }
  if (status === "unavailable") {
    return (
      <HighlightPlaceholder
        label={LABEL}
        title="Curtidas indisponíveis"
        text="Não foi possível carregar as curtidas agora. Tente recarregar a página mais tarde."
      />
    );
  }

  // Empate: fica a carta que vem antes em ordem alfabética, para o destaque não alternar.
  let winner: HighlightCard | undefined;
  let best = 0;
  for (const card of cards) {
    const count = counts[card.slug] ?? 0;
    if (count > best || (count === best && count > 0 && winner && card.name.localeCompare(winner.name) < 0)) {
      winner = card;
      best = count;
    }
  }

  if (!winner) {
    return (
      <HighlightPlaceholder
        label={LABEL}
        title="Ainda sem curtidas"
        text="Abra a página de uma carta e toque em Curtir. A mais curtida pela comunidade aparece aqui."
      />
    );
  }
  return (
    <HighlightTile
      card={winner}
      labels={[LABEL]}
      likes={best}
      emphasis={["likes"]}
      rule="A carta com mais curtidas da comunidade. Curta as suas favoritas na página de cada carta."
    />
  );
}
