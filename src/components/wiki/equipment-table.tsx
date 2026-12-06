"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { EQUIPMENT_TYPE_LABELS, formatStatBonus } from "@/lib/format";
import type { Equipment, Stars } from "@/types/wiki";
import { DataTable } from "./data-table";
import { RarityBadge } from "./rarity";
import { StarFilter, starsFilterFn } from "./star-filter";

export type EquipmentRow = Pick<Equipment, "slug" | "name" | "summary" | "stars" | "type" | "statBonus"> & {
  image?: string;
  formNames: string[];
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
        className="flex items-center gap-3 font-medium whitespace-nowrap hover:text-primary hover:underline"
      >
        {row.original.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={row.original.image}
            width={32}
            height={32}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-8 shrink-0 rounded-sm object-contain"
          />
        ) : (
          <span className="size-8 shrink-0 rounded-sm bg-muted" aria-hidden />
        )}
        {row.original.name}
      </Link>
    ),
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => EQUIPMENT_TYPE_LABELS[row.original.type],
  },
  {
    accessorKey: "stars",
    header: "Raridade inicial",
    sortDescFirst: true,
    filterFn: (row, _id, value: Stars[] | undefined) => starsFilterFn(row.original.stars, value),
    cell: ({ row }) => <RarityBadge stars={row.original.stars} />,
  },
  {
    id: "bonus",
    header: "Bônus base",
    enableSorting: false,
    cell: ({ row }) => <span className="whitespace-nowrap">{formatStatBonus(row.original.statBonus)}</span>,
  },
  {
    id: "forms",
    header: "Nomes por estrela",
    enableSorting: false,
    cell: ({ row }) => (
      <span
        className="block max-w-[28ch] truncate text-muted-foreground"
        title={row.original.formNames.join(", ")}
      >
        {row.original.formNames.join(", ") || "—"}
      </span>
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
      searchText={(row) => `${row.name} ${row.summary} ${row.formNames.join(" ")} ${row.set?.name ?? ""}`}
      initialSorting={[{ id: "type", desc: false }]}
      filters={(table) => <StarFilter column={table.getColumn("stars")} />}
    />
  );
}
