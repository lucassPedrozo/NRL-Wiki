import { formatNumber, STAT_KEYS, STAT_LABELS } from "@/lib/format";
import type { Jutsu, Stats } from "@/types/wiki";
import { JUTSU_KIND_LABELS } from "@/lib/format";
import { cn } from "@/lib/utils";
import { InfoboxRow } from "./infobox";

/** Cor do selo de cada tipo de jutsu. */
const KIND_STYLES: Record<Jutsu["kind"], string> = {
  comum: "border-border-strong text-muted-foreground",
  ativa: "border-primary/50 bg-primary-soft text-primary",
  passiva: "border-stat-hp/50 text-stat-hp",
  combo: "border-r4/50 text-r4",
};

/** Linhas de status dentro de uma infobox. Só mostra os atributos presentes. */
export function StatRows({ stats, prefix = "" }: { stats: Partial<Stats>; prefix?: string }) {
  return STAT_KEYS.filter((key) => stats[key] !== undefined).map((key) => (
    <InfoboxRow key={key} label={STAT_LABELS[key]}>
      {prefix}
      {formatNumber(stats[key] ?? 0)}
    </InfoboxRow>
  ));
}

/** Lista de jutsus: nome, tipo, custo e descrição, separados por linhas finas. */
export function JutsuList({ jutsus }: { jutsus: Jutsu[] }) {
  return (
    <ul className="grid gap-3">
      {jutsus.map((jutsu) => (
        <li
          key={jutsu.name}
          className="grid gap-x-6 gap-y-2 rounded-xl border border-border bg-card p-4 sm:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <div>
            <h3 className="text-base font-semibold">{jutsu.name}</h3>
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
          </div>
          <p className="leading-relaxed">{jutsu.description}</p>
        </li>
      ))}
    </ul>
  );
}
