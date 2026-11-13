"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { formatStatBonus } from "@/lib/format";
import type { Equipment, Stars } from "@/types/wiki";
import { DataTable } from "./data-table";
import { RarityBadge } from "./rarity";
import { StarFilter, starsFilterFn } from "./star-filter";

export type EquipmentRow = Pick<Equipment, "slug" | "name" | "summary" | "stars" | "slot" | "statBonus"> & {
  set?: { slug: string; name: string };
};

const columns: ColumnDef<EquipmentRow>[] = [
  {
    accessorKey: "name",
    header: "Equipamento",
    meta: { sticky: true },
    sortingFn: (a, b) => a.original.name.localeCompare(b.original.name, "pt-BR"),
    cell: ({ row }) => (
      <Link
        href={`/equipamentos/${row.original.slug}/`}
        className="font-medium whitespace-nowrap hover:text-primary hover:underline"
      >
        {row.original.name}
      </Link>
    ),
  },
  {
    accessorKey: "stars",
    header: "Raridade",
    sortDescFirst: true,
    filterFn: (row, _id, value: Stars[] | undefined) => starsFilterFn(row.original.stars, value),
    cell: ({ row }) => <RarityBadge stars={row.original.stars} />,
  },
  {
    accessorKey: "slot",
    header: "Slot",
    meta: { numeric: true },
  },
  {
    id: "bonus",
    header: "Bônus de status",
    enableSorting: false,
    cell: ({ row }) => <span className="whitespace-nowrap">{formatStatBonus(row.original.statBonus)}</span>,
  },
  {
    id: "set",
    accessorFn: (row) => row.set?.name ?? "",
    header: "Set",
    cell: ({ row }) =>
      row.original.set ? (
        <Link
          href={`/equipamentos/sets/${row.original.set.slug}/`}
          className="whitespace-nowrap hover:text-primary hover:underline"
        >
          {row.original.set.name}
        </Link>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
];

export function EquipmentTable({ data }: { data: EquipmentRow[] }) {
  return (
    <DataTable
      data={data}
      columns={columns}
      noun={{ singular: "equipamento", plural: "equipamentos" }}
      searchPlaceholder="Filtrar por nome"
      searchText={(row) => `${row.name} ${row.summary} ${row.set?.name ?? ""}`}
      initialSorting={[{ id: "stars", desc: true }]}
      filters={(table) => <StarFilter column={table.getColumn("stars")} />}
    />
  );
}
