import { Fragment } from "react";
import { formatStat, FULL_STAT_KEYS, FULL_STAT_LABELS } from "@/lib/format";
import type { FullStats, Jutsu } from "@/types/wiki";
import { JUTSU_KIND_LABELS } from "@/lib/format";
import { splitPlaceholders } from "@/lib/jutsu-text";
import { cn } from "@/lib/utils";
import { InfoboxRow } from "./infobox";
import { Pending } from "./pending";

/** Cor do selo de cada tipo de jutsu. */
const KIND_STYLES: Record<Jutsu["kind"], string> = {
  comum: "border-border-strong text-muted-foreground",
  ativa: "border-primary/50 bg-primary-soft text-primary",
  passiva: "border-stat-hp/50 text-stat-hp",
  combo: "border-r4/50 text-r4",
};

/** Linhas de status dentro de uma infobox. Só mostra os atributos presentes. */
export function StatRows({ stats, prefix = "" }: { stats: Partial<FullStats>; prefix?: string }) {
  return FULL_STAT_KEYS.filter((key) => stats[key] !== undefined).map((key) => (
    <InfoboxRow key={key} label={FULL_STAT_LABELS[key]}>
      {prefix}
      {formatStat(key, stats[key] ?? 0)}
    </InfoboxRow>
  ));
}

/**
 * Texto do jutsu. Os campos que o jogo calcula na partida ({damage}, {rounds}...) aparecem como
 * "a confirmar", com o nome do campo na dica.
 */
export function JutsuText({ text }: { text: string }) {
  return (
    <>
      {splitPlaceholders(text).map((part, index) =>
        part.field ? (
          <span key={index} title={`Valor calculado na partida ({${part.field}})`}>
            <Pending />
          </span>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

/** Lista de jutsus: nome, tipo, custo e descrição, separados por linhas finas. */
export function JutsuList({ jutsus }: { jutsus: Jutsu[] }) {
  return (
    <ul className="grid gap-3">
      {jutsus.map((jutsu, index) => (
        <li
          key={`${jutsu.kind}-${jutsu.name ?? jutsu.code ?? index}`}
          className="grid gap-x-6 gap-y-2 rounded-xl border border-border bg-card p-4 sm:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <div>
            <h3 className="text-base font-semibold">{jutsu.name ?? <Pending label="nome a confirmar" />}</h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className={cn(
                  "inline-flex h-5 items-center rounded-full border px-2 font-medium",
                  KIND_STYLES[jutsu.kind],
                )}
              >
                {JUTSU_KIND_LABELS[jutsu.kind]}
              </span>
              {jutsu.chakraCost !== undefined && (
                <span>
                  <span className="tabular-nums">{jutsu.chakraCost}</span> de chakra
                </span>
              )}
            </p>
            {jutsu.altNames?.length ? (
              <p className="mt-1.5 text-xs text-muted-foreground">
                No catálogo do jogo: {jutsu.altNames.join(", ")}
              </p>
            ) : null}
          </div>
          <div className="leading-relaxed">
            {jutsu.description ? (
              <p>
                <JutsuText text={jutsu.description} />
              </p>
            ) : (
              <p className="text-muted-foreground">
                Sem texto em português no catálogo
                {jutsu.code && (
                  <>
                    {" "}
                    (código <code className="text-xs">{jutsu.code}</code>)
                  </>
                )}
                . <Pending />
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
