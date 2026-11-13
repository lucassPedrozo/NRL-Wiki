import { formatNumber, STAT_KEYS, STAT_LABELS } from "@/lib/format";
import type { Jutsu, Stats } from "@/types/wiki";
import { JUTSU_KIND_LABELS } from "@/lib/format";
import { InfoboxRow } from "./infobox";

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
    <ul className="divide-y divide-border border-y border-border">
      {jutsus.map((jutsu) => (
        <li key={jutsu.name} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[12rem_minmax(0,1fr)]">
          <div>
            <h3 className="font-sans text-base font-semibold tracking-normal">{jutsu.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {JUTSU_KIND_LABELS[jutsu.kind]}
              {jutsu.chakraCost !== undefined && (
                <>
                  {" · "}
                  <span className="tabular-nums">{jutsu.chakraCost}</span> de chakra
                </>
              )}
            </p>
          </div>
          <p>{jutsu.description}</p>
        </li>
      ))}
    </ul>
  );
}
