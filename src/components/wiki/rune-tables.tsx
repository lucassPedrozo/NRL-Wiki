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

/** Valor de um nível: confirmado no jogo, aproximado pela curva de crescimento ou ausente. */
export function runeValueAt(rune: Rune, index: number) {
  const confirmed = rune.values[index];
  if (confirmed !== null && confirmed !== undefined) return { value: confirmed, estimated: false };
  const estimate = rune.estimates?.[index];
  if (estimate !== null && estimate !== undefined) return { value: estimate, estimated: true };
  return null;
}

function Approx({ value }: { value: number }) {
  return (
    <span
      className="text-muted-foreground italic"
      title="Valor aproximado: ainda não visto nesta runa no jogo"
    >
      ≈ {formatNumber(value)}
    </span>
  );
}

/** Valor de uma runa em cada nível, com o crescimento sobre o nível anterior. */
export function RuneValueTable({ rune }: { rune: Rune }) {
  return (
    <Table aria-label={`Valores da runa ${rune.name} por nível`}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Nível</TableHead>
          <TableHead data-numeric>{rune.name}</TableHead>
          <TableHead data-numeric>Sobre o nível anterior</TableHead>
          <TableHead>Situação</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rune.values.map((_, index) => {
          const current = runeValueAt(rune, index);
          const previous = index > 0 ? runeValueAt(rune, index - 1) : null;
          const approxRatio = current?.estimated || previous?.estimated;
          return (
            <TableRow key={index}>
              <TableCell className="font-medium tabular-nums">Nv. {index + 1}</TableCell>
              <TableCell data-numeric>
                {!current ? (
                  <Pending />
                ) : current.estimated ? (
                  <Approx value={current.value} />
                ) : (
                  formatNumber(current.value)
                )}
              </TableCell>
              <TableCell data-numeric className="text-muted-foreground">
                {current && previous
                  ? `${approxRatio ? "≈ " : ""}×${(current.value / previous.value).toFixed(2).replace(".", ",")}`
                  : "—"}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {!current ? "A confirmar" : current.estimated ? "Aproximado" : "Confirmado no jogo"}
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
          <TableHead>Confirmados</TableHead>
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
              const current = runeValueAt(rune, index);
              return (
                <TableCell key={index} data-numeric className="whitespace-nowrap">
                  {!current ? (
                    <span className="text-muted-foreground">—</span>
                  ) : current.estimated ? (
                    <Approx value={current.value} />
                  ) : (
                    formatNumber(current.value)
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
