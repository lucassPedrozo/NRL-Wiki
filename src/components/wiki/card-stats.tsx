"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatNumber } from "@/lib/format";
import { type BonusStage, setBonusTotal } from "@/lib/set-bonus";
import { cn } from "@/lib/utils";
import type { CardSetBonus, CardStarLevel, Stars } from "@/types/wiki";
import { BonusControl } from "./bonus-control";
import { Segmented } from "./choice-group";
import { InfoTip } from "./info-tip";
import { RarityBadge } from "./rarity";
import { StatMeter } from "./stat-meter";

function Growth({ value, previous }: { value: number; previous?: number }) {
  if (!previous) return <span className="text-xs text-muted-foreground">estrela inicial</span>;
  const percent = ((value - previous) / previous) * 100;
  return (
    <span className="text-xs text-muted-foreground tabular-nums">
      +{formatNumber(value - previous)} ({percent.toFixed(1).replace(".", ",")}%)
      <span className="sr-only"> em relação à estrela anterior</span>
    </span>
  );
}

/**
 * Painel de status da carta: escolha a estrela e veja a arte, o ataque, o HP e o nível máximo
 * daquela estrela. Com "Somar adicional do conjunto" ligado, o bônus acumulado da ficha entra
 * nos valores exibidos. Abaixo, o comparativo de todas as estrelas.
 */
export function CardStats({
  name,
  levels,
  setBonuses,
}: {
  name: string;
  levels: CardStarLevel[];
  setBonuses: CardSetBonus[];
}) {
  const [stars, setStars] = useState<Stars>(levels.at(-1)?.stars ?? 6);
  const [withBonus, setWithBonus] = useState(false);
  const [stage, setStage] = useState<BonusStage>("6");
  const bonusAt = (at: Stars) => (withBonus ? setBonusTotal(setBonuses, stage, at) : { ataque: 0, vida: 0 });

  const index = Math.max(
    0,
    levels.findIndex((level) => level.stars === stars),
  );
  const level = levels[index];
  const previous = index > 0 ? levels[index - 1] : undefined;
  const top = levels.at(-1);
  if (!level || !top) return null;
  const bonus = bonusAt(level.stars);
  const topBonus = bonusAt(top.stars);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Estrela</span>
          <Segmented<Stars>
            label={`Estrela de ${name}`}
            value={stars}
            onChange={setStars}
            options={levels.map((item) => ({
              value: item.stars,
              label: (
                <>
                  {item.stars}
                  <Star className="fill-current" strokeWidth={0} aria-hidden />
                </>
              ),
              ariaLabel: `${item.stars} estrelas`,
            }))}
          />
        </div>
        {setBonuses.length > 0 && (
          <BonusControl
            enabled={withBonus}
            onEnabledChange={setWithBonus}
            stage={stage}
            onStageChange={setStage}
          />
        )}
      </div>

      <div className="grid gap-6 @xl/main:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] @xl/main:items-start">
        {level.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={level.image.src}
            src={level.image.src}
            width={level.image.width}
            height={level.image.height}
            alt={level.image.alt}
            fetchPriority="high"
            decoding="async"
            className="mx-auto aspect-[4/5] w-full max-w-52 animate-scale-in rounded-xl border border-border bg-muted object-cover shadow-[var(--shadow-lift)]"
          />
        )}

        <dl
          className="divide-y divide-border rounded-xl border border-border bg-card shadow-[var(--shadow-card)]"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-sm text-muted-foreground">Estrela</dt>
            <dd className="flex items-center gap-2 text-sm">
              <RarityBadge stars={level.stars} />
              <span className="text-muted-foreground">nível 1 de {level.levelCap}</span>
            </dd>
          </div>
          {(
            [
              ["ataque", "Ataque"],
              ["vida", "HP"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="grid gap-1.5 px-4 py-3">
              <dt className="flex items-baseline justify-between gap-4">
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  {label}
                  <InfoTip term={key === "ataque" ? "ataque" : "hp"} />
                </span>
                {withBonus ? (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {formatNumber(level[key])} + {formatNumber(bonus[key])} do conjunto
                  </span>
                ) : (
                  <Growth value={level[key]} previous={previous?.[key]} />
                )}
              </dt>
              <dd>
                <StatMeter
                  stat={key}
                  value={level[key] + bonus[key]}
                  max={Math.max(top[key] + topBonus[key], level[key] + bonus[key])}
                  size="lg"
                  className="items-start"
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h3 className="text-sm font-semibold">
          Comparativo por estrela{withBonus && " (com adicional do conjunto)"}
        </h3>
        <p className="mb-2 text-xs text-muted-foreground">
          Toque em uma linha para ver aquela estrela acima.
        </p>
        <Table aria-label={`Status de ${name} por estrela`}>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Estrela</TableHead>
              <TableHead data-numeric>Nível máx.</TableHead>
              <TableHead data-numeric>Ataque</TableHead>
              <TableHead data-numeric>HP</TableHead>
              <TableHead data-numeric>Sem rótulo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {levels.map((item) => (
              <TableRow
                key={item.stars}
                onClick={() => setStars(item.stars)}
                className={cn(
                  "cursor-pointer",
                  item.stars === stars && "bg-accent shadow-[inset_2px_0_0_var(--primary)] hover:bg-accent",
                )}
              >
                <TableCell>
                  <RarityBadge stars={item.stars} />
                </TableCell>
                <TableCell data-numeric>{item.levelCap}</TableCell>
                <TableCell data-numeric>{formatNumber(item.ataque + bonusAt(item.stars).ataque)}</TableCell>
                <TableCell data-numeric>{formatNumber(item.vida + bonusAt(item.stars).vida)}</TableCell>
                <TableCell data-numeric className="text-muted-foreground">
                  {item.unlabeled ?? "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
