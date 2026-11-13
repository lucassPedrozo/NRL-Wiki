"use client";

import type { Column } from "@tanstack/react-table";
import { Star } from "lucide-react";
import { STAR_VALUES, type Stars } from "@/types/wiki";
import { ChipGroup } from "./choice-group";

/** Filtro de raridade com seleção múltipla, ligado a uma coluna da tabela. */
export function StarFilter<T>({
  column,
  values = STAR_VALUES,
}: {
  column?: Column<T, unknown>;
  values?: readonly Stars[];
}) {
  if (!column) return null;
  return (
    <ChipGroup<Stars>
      label="Filtrar por raridade"
      value={(column.getFilterValue() as Stars[] | undefined) ?? []}
      onChange={(value) => column.setFilterValue(value.length ? value : undefined)}
      options={values.map((value) => ({
        value,
        label: (
          <>
            {value}
            <Star className="fill-current" strokeWidth={0} aria-hidden />
          </>
        ),
        ariaLabel: `${value} estrelas`,
      }))}
    />
  );
}

export function starsFilterFn(value: Stars, filter: Stars[] | undefined) {
  return !filter?.length || filter.includes(value);
}
