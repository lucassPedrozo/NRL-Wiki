import { Heart } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CardClass, ImageAsset } from "@/types/wiki";
import { ClassBadge } from "./class-badge";

/** Dados de uma carta exibida num destaque. Serializável: também vai para o destaque de curtidas. */
export interface HighlightCard {
  slug: string;
  name: string;
  class: CardClass;
  unobtainable?: boolean;
  image?: ImageAsset;
  ataque: number;
  vida: number;
}

type Stat = "ataque" | "vida" | "likes";

const tagClass = "rounded-sm bg-primary-soft px-1.5 py-0.5 text-[0.6875rem] font-semibold text-primary";

/** Cartão de um destaque: arte, títulos conquistados, status e a regra que levou à escolha. */
export function HighlightTile({
  card,
  labels,
  rule,
  emphasis = [],
  likes,
}: {
  card: HighlightCard;
  labels: string[];
  rule: string;
  /** Status que o critério valoriza; ficam coloridos. */
  emphasis?: Stat[];
  /** Com valor, mostra também as curtidas da carta. */
  likes?: number;
}) {
  const stats: { key: Stat; label: ReactNode; value: number; tone: string }[] = [
    { key: "ataque", label: "Ataque", value: card.ataque, tone: "text-stat-attack" },
    { key: "vida", label: "HP", value: card.vida, tone: "text-stat-hp" },
  ];
  if (likes !== undefined)
    stats.unshift({ key: "likes", label: "Curtidas", value: likes, tone: "text-primary" });

  return (
    <Link
      href={`/cartas/${card.slug}/`}
      className="lift group flex h-full gap-4 rounded-xl border border-border bg-card p-3"
    >
      <span className="block aspect-[4/5] w-20 shrink-0 self-start overflow-hidden rounded-lg bg-muted">
        {card.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.image.src}
            width={card.image.width}
            height={card.image.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="zoom-img size-full object-cover"
          />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex flex-wrap gap-1">
          {labels.map((label) => (
            <span key={label} className={tagClass}>
              {label}
            </span>
          ))}
        </span>
        <span className="mt-2 truncate font-semibold transition-colors group-hover:text-primary">
          {card.name}
        </span>
        <span className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          <ClassBadge value={card.class} />
          {card.unobtainable && (
            <span className="rounded-sm border border-dashed border-border-strong px-1.5">Indisponível</span>
          )}
        </span>
        <dl className="mt-3 flex gap-5">
          {stats.map((stat) => (
            <div key={stat.key} className="flex flex-col-reverse">
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              <dd
                className={cn(
                  "inline-flex items-center gap-1 font-display text-lg leading-tight font-semibold tabular-nums",
                  emphasis.includes(stat.key) && stat.tone,
                )}
              >
                {stat.key === "likes" && <Heart className="size-4 fill-current" aria-hidden />}
                {formatNumber(stat.value)}
              </dd>
            </div>
          ))}
        </dl>
        <span className="mt-2 text-xs leading-snug text-muted-foreground">{rule}</span>
      </span>
    </Link>
  );
}

/** Cartão no formato de um destaque, para estados sem carta (carregando, sem dados). */
export function HighlightPlaceholder({
  label,
  title,
  text,
  loading,
}: {
  label: string;
  title: string;
  text: string;
  loading?: boolean;
}) {
  return (
    <div
      aria-busy={loading || undefined}
      className="flex h-full gap-4 rounded-xl border border-dashed border-border-strong p-3"
    >
      <span
        aria-hidden
        className={cn(
          "flex aspect-[4/5] w-20 shrink-0 items-center justify-center self-start rounded-lg bg-muted text-muted-foreground",
          loading && "animate-pulse",
        )}
      >
        <Heart className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex">
          <span className={tagClass}>{label}</span>
        </span>
        <span className="mt-2 font-semibold">{title}</span>
        <span className="mt-1 text-xs leading-snug text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}
