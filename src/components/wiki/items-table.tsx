"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { ITEM_CATEGORY_LABELS } from "@/lib/format";
import type { Item, ItemCategory } from "@/types/wiki";
import { ChipGroup } from "./choice-group";
import { DataTable } from "./data-table";

export type ItemRow = Pick<Item, "slug" | "name" | "summary" | "category" | "source"> & { image?: string };

const CATEGORIES: ItemCategory[] = ["material", "consumivel", "moeda", "fragmento"];

const columns: ColumnDef<ItemRow>[] = [
  {
    accessorKey: "name",
    header: "Item",
    meta: { sticky: true, width: "30%" },
    sortingFn: (a, b) => a.original.name.localeCompare(b.original.name, "pt-BR"),
    cell: ({ row }) => (
      <Link
        href={`/itens/${row.original.slug}/`}
        className="flex min-w-0 items-center gap-3 font-medium hover:text-primary hover:underline"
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
        <span className="truncate">{row.original.name}</span>
      </Link>
    ),
  },
  {
    accessorKey: "category",
    header: "Categoria",
    meta: { width: "14%" },
    filterFn: (row, _id, value: ItemCategory[] | undefined) =>
      !value?.length || value.includes(row.original.category),
    cell: ({ row }) => ITEM_CATEGORY_LABELS[row.original.category],
  },
  {
    accessorKey: "summary",
    header: "Descrição",
    enableSorting: false,
    meta: { width: "32%" },
    cell: ({ getValue }) => (
      <span className="block truncate text-muted-foreground" title={getValue<string>()}>
        {getValue<string>() || "—"}
      </span>
    ),
  },
  {
    accessorKey: "source",
    header: "Onde obter",
    meta: { width: "24%" },
    sortUndefined: "last",
    cell: ({ getValue }) => (
      <span className="block truncate text-muted-foreground" title={getValue<string | undefined>()}>
        {getValue<string | undefined>() ?? "—"}
      </span>
    ),
  },
];

export function ItemsTable({ data }: { data: ItemRow[] }) {
  return (
    <DataTable
      data={data}
      columns={columns}
      noun={{ singular: "item", plural: "itens" }}
      searchPlaceholder="Buscar item, descrição ou origem"
      searchText={(row) => `${row.name} ${row.summary} ${row.source ?? ""}`}
      initialSorting={[{ id: "name", desc: false }]}
      filters={(table) => {
        const column = table.getColumn("category");
        if (!column) return null;
        return (
          <ChipGroup<ItemCategory>
            label="Filtrar por categoria"
            value={(column.getFilterValue() as ItemCategory[] | undefined) ?? []}
            onChange={(value) => column.setFilterValue(value.length ? value : undefined)}
            options={CATEGORIES.map((value) => ({ value, label: ITEM_CATEGORY_LABELS[value] }))}
          />
        );
      }}
    />
  );
}
