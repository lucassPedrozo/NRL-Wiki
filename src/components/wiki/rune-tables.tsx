import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatNumber } from "@/lib/format";
import type { RuneCostStep } from "@/lib/repository";
import type { Rune } from "@/types/wiki";
import { Pending } from "./pending";

/** Fusão e custo em ouro de cada nível, igual para todas as runas. */
export function RuneCostTable({ steps, shapes }: { steps: RuneCostStep[]; shapes?: (string | null)[] }) {
  return (
    <Table aria-label="Custo das runas por nível">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Nível</TableHead>
          {shapes && <TableHead>Ícone</TableHead>}
          <TableHead>Como obter</TableHead>
          <TableHead data-numeric>Runas nível 1</TableHead>
          <TableHead data-numeric>Ouro total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {steps.map((step) => (
          <TableRow key={step.level}>
            <TableCell className="font-medium tabular-nums">Nv. {step.level}</TableCell>
            {shapes && <TableCell>{shapes[step.level - 1] ?? <Pending />}</TableCell>}
            <TableCell className="whitespace-nowrap text-muted-foreground">
              {step.fromPrevious ? `Fundir ${step.fromPrevious} runas nv. ${step.level - 1}` : "Comprar"}
            </TableCell>
            <TableCell data-numeric>{formatNumber(step.baseRunes)}</TableCell>
            <TableCell data-numeric className="font-medium">
              {formatNumber(step.gold)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export type RuneLevelStatus = "confere" | "diverge" | "catalogo" | "ausente";

/** Valor de um nível: o visto no jogo e o do catálogo, e se os dois conferem. */
export function runeLevel(rune: Rune, index: number) {
  const seen = rune.values[index] ?? null;
  const catalog = rune.catalogValues?.[index] ?? null;
  const status: RuneLevelStatus =
    seen !== null && catalog !== null
      ? seen === catalog
        ? "confere"
        : "diverge"
      : seen !== null
        ? "confere"
        : catalog !== null
          ? "catalogo"
          : "ausente";
  return { seen, catalog, status, shown: seen ?? catalog };
}

const STATUS_LABELS: Record<RuneLevelStatus, string> = {
  confere: "Visto no jogo",
  diverge: "Jogo e catálogo divergem",
  catalogo: "Só no catálogo",
  ausente: "A confirmar",
};

/** Valor do catálogo para um nível ainda não visto no jogo. */
function CatalogOnly({ value }: { value: number }) {
  return (
    <span className="text-muted-foreground italic" title="Valor do catálogo do jogo; ainda não visto no jogo">
      {formatNumber(value)}
    </span>
  );
}

/** Valor de uma runa em cada nível: o visto no jogo, o do catálogo e o crescimento sobre o nível anterior. */
export function RuneValueTable({ rune }: { rune: Rune }) {
  return (
    <Table aria-label={`Valores da runa ${rune.name} por nível`}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Nível</TableHead>
          <TableHead data-numeric>No jogo</TableHead>
          <TableHead data-numeric>Catálogo</TableHead>
          <TableHead data-numeric>Sobre o nível anterior</TableHead>
          <TableHead>Situação</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rune.values.map((_, index) => {
          const current = runeLevel(rune, index);
          const previous = index > 0 ? runeLevel(rune, index - 1) : null;
          return (
            <TableRow key={index}>
              <TableCell className="font-medium tabular-nums">Nv. {index + 1}</TableCell>
              <TableCell data-numeric>
                {current.seen !== null ? (
                  formatNumber(current.seen)
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell
                data-numeric
                className={
                  current.status === "diverge" ? "font-medium text-primary" : "text-muted-foreground"
                }
              >
                {current.catalog !== null ? formatNumber(current.catalog) : "—"}
              </TableCell>
              <TableCell data-numeric className="text-muted-foreground">
                {current.shown !== null && previous?.shown
                  ? `×${(current.shown / previous.shown).toFixed(2).replace(".", ",")}`
                  : "—"}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {current.status === "ausente" ? <Pending /> : STATUS_LABELS[current.status]}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

/** Todas as runas lado a lado, do nível 1 ao 10. */
export function RuneMatrix({ runes }: { runes: Rune[] }) {
  const levels = runes[0]?.values.map((_, index) => index + 1) ?? [];
  return (
    <Table aria-label="Valores de todas as runas por nível">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="sticky left-0 z-10 bg-muted">Runa</TableHead>
          <TableHead>Vistos no jogo</TableHead>
          {levels.map((level) => (
            <TableHead key={level} data-numeric>
              Nv. {level}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {runes.map((rune) => (
          <TableRow key={rune.slug} className="group">
            <TableCell className="sticky left-0 z-10 bg-card font-medium whitespace-nowrap transition-colors group-hover:bg-muted">
              <Link href={`/runas/${rune.slug}/`} className="hover:text-primary hover:underline">
                {rune.name}
              </Link>
              {rune.attribute !== rune.name && (
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">({rune.attribute})</span>
              )}
            </TableCell>
            <TableCell className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              {rune.values.filter((value) => value !== null).length} de {rune.values.length}
            </TableCell>
            {rune.values.map((_, index) => {
              const current = runeLevel(rune, index);
              return (
                <TableCell key={index} data-numeric className="whitespace-nowrap">
                  {current.status === "ausente" ? (
                    <span className="text-muted-foreground">—</span>
                  ) : current.status === "catalogo" ? (
                    <CatalogOnly value={current.catalog!} />
                  ) : (
                    <>
                      {formatNumber(current.seen!)}
                      {current.status === "diverge" && (
                        <sup
                          className="ml-0.5 text-primary"
                          title={`Catálogo do jogo: ${formatNumber(current.catalog!)}`}
                        >
                          ≠
                        </sup>
                      )}
                    </>
                  )}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
