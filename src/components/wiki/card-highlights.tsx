import type { Card, CardStarLevel, ImageAsset } from "@/types/wiki";
import { type HighlightCard, HighlightTile } from "./highlight-tile";
import { MostLikedHighlight } from "./most-liked-highlight";

/** Carta no nível mais alto registrado, sem importar quantas estrelas isso dá. */
type Candidate = { card: Card; top: CardStarLevel; image?: ImageAsset };
type Max = { ataque: number; vida: number };

interface Criterion {
  label: string;
  /** Como a carta foi escolhida, em uma frase. */
  rule: string;
  /** Status que o critério valoriza; fica em destaque no cartão. */
  stat?: "ataque" | "vida";
  pick: (candidates: Candidate[], max: Max) => Candidate | undefined;
}

const best = (candidates: Candidate[], score: (entry: Candidate) => number) =>
  candidates.reduce<Candidate | undefined>(
    (winner, entry) => (!winner || score(entry) > score(winner) ? entry : winner),
    undefined,
  );

const total = ({ top }: Candidate) => top.ataque + top.vida;

const CRITERIA: Criterion[] = [
  {
    label: "Maior ataque",
    rule: "O Ataque mais alto entre todas as cartas.",
    stat: "ataque",
    pick: (candidates) => best(candidates, ({ top }) => top.ataque),
  },
  {
    label: "Maior HP",
    rule: "O HP mais alto entre todas as cartas.",
    stat: "vida",
    pick: (candidates) => best(candidates, ({ top }) => top.vida),
  },
  {
    label: "Mais forte no geral",
    rule: "A maior soma de Ataque + HP.",
    pick: (candidates) => best(candidates, total),
  },
  {
    label: "Mais equilibrada",
    rule: "Ataque e HP mais parecidos, em proporção ao maior valor de cada um.",
    pick: (candidates, max) =>
      best(candidates, ({ top }) => -Math.abs(Math.log(top.ataque / max.ataque / (top.vida / max.vida)))),
  },
  {
    label: "Melhor defensora",
    rule: "Entre as cartas de classe Defesa, o HP mais alto.",
    stat: "vida",
    pick: (candidates) =>
      best(
        candidates.filter(({ card }) => card.class === "Defesa"),
        ({ top }) => top.vida,
      ),
  },
  {
    label: "Melhor curandeira",
    rule: "Entre as cartas de classe Cura, a maior soma de Ataque + HP.",
    pick: (candidates) =>
      best(
        candidates.filter(({ card }) => card.class === "Cura"),
        total,
      ),
  },
  {
    label: "Melhor híbrida",
    rule: "Entre as cartas de classe Híbrido, a maior soma de Ataque + HP.",
    pick: (candidates) =>
      best(
        candidates.filter(({ card }) => card.class === "Híbrido"),
        total,
      ),
  },
  {
    label: "Melhor com passiva",
    rule: "Entre as cartas com habilidade passiva, a maior soma de Ataque + HP.",
    pick: (candidates) =>
      best(
        candidates.filter(({ card }) => card.jutsus.some((jutsu) => jutsu.kind === "passiva")),
        total,
      ),
  },
];

/**
 * Cartas que se destacam em cada critério. Entram todas as cartas de personagem, obtíveis ou não,
 * cada uma no nível mais alto registrado; a raridade não conta. Uma carta que vence mais de um
 * critério aparece uma vez só, com todos os títulos.
 */
export function CardHighlights({ cards }: { cards: Card[] }) {
  const candidates = cards
    .filter((card) => !card.material)
    .flatMap((card) => {
      const top = card.levels.at(-1);
      const image = top?.image ?? card.levels.findLast((level) => level.image)?.image;
      return top ? [{ card, top, image }] : [];
    });
  if (candidates.length === 0) return null;
  const max = {
    ataque: Math.max(...candidates.map(({ top }) => top.ataque)),
    vida: Math.max(...candidates.map(({ top }) => top.vida)),
  };

  const winners = new Map<string, Candidate & { criteria: Criterion[] }>();
  for (const criterion of CRITERIA) {
    const entry = criterion.pick(candidates, max);
    if (!entry) continue;
    const current = winners.get(entry.card.slug);
    if (current) current.criteria.push(criterion);
    else winners.set(entry.card.slug, { ...entry, criteria: [criterion] });
  }

  const toTile = ({ card, top, image }: Candidate): HighlightCard => ({
    slug: card.slug,
    name: card.name,
    class: card.class,
    unobtainable: card.unobtainable,
    image,
    ataque: top.ataque,
    vida: top.vida,
  });

  return (
    <ul className="grid gap-3 @2xl/main:grid-cols-2 @5xl/main:grid-cols-3">
      <li>
        <MostLikedHighlight cards={candidates.map(toTile)} />
      </li>
      {[...winners.values()].map((entry) => (
        <li key={entry.card.slug}>
          <HighlightTile
            card={toTile(entry)}
            labels={entry.criteria.map((criterion) => criterion.label)}
            rule={entry.criteria.map((criterion) => criterion.rule).join(" ")}
            emphasis={entry.criteria.flatMap((criterion) => (criterion.stat ? [criterion.stat] : []))}
          />
        </li>
      ))}
    </ul>
  );
}
