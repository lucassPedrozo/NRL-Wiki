"use client";

import { Star, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { formatNumber } from "@/lib/format";
import { COMPARE_LIMIT, compareHref, useCompareSelection } from "@/lib/compare";
import { type BonusStage, setBonusTotal } from "@/lib/set-bonus";
import { cn } from "@/lib/utils";
import type { Card, Jutsu, Stars } from "@/types/wiki";
import { BonusControl } from "./bonus-control";
import { Segmented } from "./choice-group";
import { ClassBadge } from "./class-badge";
import { RarityBadge } from "./rarity";
import { StatMeter } from "./stat-meter";

type StarChoice = Stars | "max";

export type CompareCard = Pick<
  Card,
  | "slug"
  | "name"
  | "class"
  | "stars"
  | "levels"
  | "jutsus"
  | "setBonuses"
  | "obtainedFrom"
  | "unobtainable"
  | "material"
>;

function JutsuCell({ jutsu }: { jutsu?: Jutsu }) {
  if (!jutsu) return <span className="text-muted-foreground">—</span>;
  return (
    <div className="space-y-1">
      <p className="font-medium">{jutsu.name}</p>
      <p className="text-xs leading-relaxed text-muted-foreground">{jutsu.description}</p>
    </div>
  );
}

/** Linha da tabela de comparação, com o rótulo fixo à esquerda. */
function Row({ label, children }: { label: string; children: ReactNode[] }) {
  return (
    <tr className="border-b border-border align-top">
      <th
        scope="row"
        className="sticky left-0 z-10 w-28 bg-background py-3 pr-3 text-left text-xs font-semibold text-muted-foreground"
      >
        {label}
      </th>
      {children.map((child, index) => (
        <td key={index} className="min-w-52 px-3 py-3 text-sm">
          {child}
        </td>
      ))}
    </tr>
  );
}

/**
 * Comparação lado a lado de até 4 cartas. As cartas vêm do endereço (?c=slug1,slug2), então
 * a comparação pode ser compartilhada por link.
 */
export function CardCompare({ cards }: { cards: CompareCard[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const { set } = useCompareSelection();
  const [choice, setChoice] = useState<StarChoice>("max");
  const [withBonus, setWithBonus] = useState(false);
  const [stage, setStage] = useState<BonusStage>("6");

  const slugs = useMemo(
    () =>
      (params.get("c") ?? "")
        .split(",")
        .map((slug) => decodeURIComponent(slug.trim()))
        .filter(
          (slug, index, all) => slug && all.indexOf(slug) === index && cards.some((c) => c.slug === slug),
        )
        .slice(0, COMPARE_LIMIT),
    [params, cards],
  );
  const chosen = slugs.flatMap((slug) => cards.find((card) => card.slug === slug) ?? []);

  // Mantém a seleção da lista de cartas igual à do endereço.
  useEffect(() => set(slugs), [slugs, set]);

  const update = (next: string[]) => router.replace(compareHref(next), { scroll: false });

  const starOptions = [...new Set(cards.flatMap((card) => card.levels.map((level) => level.stars)))].sort(
    (a, b) => a - b,
  ) as Stars[];

  const resolved = chosen.map((card) => {
    const level = choice === "max" ? card.levels.at(-1) : card.levels.find((l) => l.stars === choice);
    const bonus =
      level && withBonus ? setBonusTotal(card.setBonuses, stage, level.stars) : { ataque: 0, vida: 0 };
    return {
      card,
      level,
      bonus,
      ataque: level ? level.ataque + bonus.ataque : undefined,
      vida: level ? level.vida + bonus.vida : undefined,
    };
  });
  const best = (key: "ataque" | "vida" | "total") =>
    Math.max(...resolved.map((r) => (key === "total" ? (r.ataque ?? 0) + (r.vida ?? 0) : (r[key] ?? 0))));
  const max = { ataque: best("ataque"), vida: best("vida") };

  const statCell = (value: number | undefined, key: "ataque" | "vida" | "total", extra?: number) => {
    if (value === undefined) return <span className="text-muted-foreground">Sem dados nesta estrela</span>;
    const isBest = resolved.length > 1 && value === best(key);
    return (
      <div className="space-y-1">
        {key === "total" ? (
          <span className={cn("text-md font-semibold tabular-nums", isBest && "text-primary")}>
            {formatNumber(value)}
          </span>
        ) : (
          <StatMeter
            stat={key}
            value={value}
            max={max[key]}
            className={cn("items-start", isBest && "[&>span:first-child]:text-primary")}
          />
        )}
        {isBest && <p className="text-[0.6875rem] font-medium text-primary">Maior valor</p>}
        {extra ? (
          <p className="text-[0.6875rem] text-muted-foreground tabular-nums">
            +{formatNumber(extra)} do conjunto
          </p>
        ) : null}
      </div>
    );
  };

  const addable = cards
    .filter((card) => !slugs.includes(card.slug))
    .sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name, "pt-BR"));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Status em</span>
          <Segmented<StarChoice>
            label="Estrela dos status comparados"
            value={choice}
            onChange={setChoice}
            options={[
              { value: "max", label: "Máx.", ariaLabel: "Estrela máxima de cada carta" },
              ...starOptions.map((value) => ({
                value,
                label: (
                  <>
                    {value}
                    <Star className="fill-current" strokeWidth={0} aria-hidden />
                  </>
                ),
                ariaLabel: `${value} estrelas`,
              })),
            ]}
          />
        </div>
        <BonusControl
          enabled={withBonus}
          onEnabledChange={setWithBonus}
          stage={stage}
          onStageChange={setStage}
        />
        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Adicionar</span>
          <select
            value=""
            disabled={slugs.length >= COMPARE_LIMIT}
            onChange={(event) => event.target.value && update([...slugs, event.target.value])}
            className="h-8 max-w-56 rounded-md border border-input bg-background px-2 text-sm disabled:opacity-50"
          >
            <option value="">
              {slugs.length >= COMPARE_LIMIT ? `Limite de ${COMPARE_LIMIT} cartas` : "Escolher carta…"}
            </option>
            {addable.map((card) => (
              <option key={card.slug} value={card.slug}>
                {card.name} ({card.stars}★, {card.class})
              </option>
            ))}
          </select>
        </label>
      </div>

      {chosen.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
          Nenhuma carta escolhida. Marque cartas com o botão + na{" "}
          <Link href="/cartas/" className="text-primary hover:underline">
            lista de cartas
          </Link>{" "}
          ou use o campo “Adicionar”.
        </p>
      ) : (
        <div className="relative overflow-x-auto overscroll-x-contain">
          <table className="w-full border-collapse">
            <caption className="sr-only">
              Comparação entre {chosen.map((card) => card.name).join(", ")}
            </caption>
            <thead>
              <tr className="border-b border-border align-bottom">
                <th scope="col" className="sticky left-0 z-10 w-28 bg-background" />
                {resolved.map(({ card, level }) => (
                  <th key={card.slug} scope="col" className="min-w-52 px-3 pb-3 text-left font-normal">
                    <div className="flex items-start gap-3">
                      {level?.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={level.image.src}
                          width={64}
                          height={80}
                          alt=""
                          className="h-20 w-16 shrink-0 rounded-md border border-border object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1 space-y-1">
                        <Link
                          href={`/cartas/${card.slug}/`}
                          className="block font-semibold hover:text-primary hover:underline"
                        >
                          {card.name}
                        </Link>
                        <ClassBadge value={card.class} className="text-xs text-muted-foreground" />
                      </div>
                      <button
                        type="button"
                        onClick={() => update(slugs.filter((slug) => slug !== card.slug))}
                        aria-label={`Remover ${card.name} da comparação`}
                        className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                      >
                        <X className="size-4" aria-hidden />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Raridade">
                {resolved.map(({ card, level }) => (
                  <span key={card.slug} className="flex items-center gap-1.5">
                    <RarityBadge stars={card.stars} />
                    {level && level.stars !== card.stars && (
                      <span className="text-xs text-muted-foreground">exibida em {level.stars}★</span>
                    )}
                  </span>
                ))}
              </Row>
              <Row label="Ataque">
                {resolved.map((r) => (
                  <div key={r.card.slug}>{statCell(r.ataque, "ataque", r.bonus.ataque)}</div>
                ))}
              </Row>
              <Row label="HP">
                {resolved.map((r) => (
                  <div key={r.card.slug}>{statCell(r.vida, "vida", r.bonus.vida)}</div>
                ))}
              </Row>
              <Row label="Ataque + HP">
                {resolved.map((r) => (
                  <div key={r.card.slug}>
                    {statCell(r.level ? (r.ataque ?? 0) + (r.vida ?? 0) : undefined, "total")}
                  </div>
                ))}
              </Row>
              <Row label="Nível máx.">
                {resolved.map(({ card, level }) => (
                  <span key={card.slug} className="tabular-nums">
                    {level?.levelCap ?? "—"}
                  </span>
                ))}
              </Row>
              <Row label="Habilidade comum">
                {resolved.map(({ card }) => (
                  <JutsuCell key={card.slug} jutsu={card.jutsus.find((j) => j.kind === "comum")} />
                ))}
              </Row>
              <Row label="Habilidade ativa">
                {resolved.map(({ card }) => (
                  <JutsuCell key={card.slug} jutsu={card.jutsus.find((j) => j.kind === "ativa")} />
                ))}
              </Row>
              <Row label="Habilidade passiva">
                {resolved.map(({ card }) => (
                  <JutsuCell key={card.slug} jutsu={card.jutsus.find((j) => j.kind === "passiva")} />
                ))}
              </Row>
              <Row label="Obtenção">
                {resolved.map(({ card }) => (
                  <span key={card.slug} className={cn(!card.obtainedFrom && "text-muted-foreground")}>
                    {card.obtainedFrom ?? (card.unobtainable ? "Indisponível no momento" : "A confirmar")}
                  </span>
                ))}
              </Row>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
