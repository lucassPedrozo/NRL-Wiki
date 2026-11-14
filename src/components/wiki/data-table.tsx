"use client";

import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type SortingState,
  type Table as TanTable,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Rows3,
  Search,
  SearchX,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Segmented } from "./choice-group";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    numeric?: boolean;
    /** Coluna fixa à esquerda quando a tabela rola na horizontal. */
    sticky?: boolean;
  }
}

type View = "tabela" | "galeria";

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  /** Rótulo do conjunto, usado na contagem ("12 cartas") e no aria-label da tabela. */
  noun: { singular: string; plural: string };
  searchPlaceholder: string;
  /** Texto usado pela busca da tabela. */
  searchText: (row: T) => string;
  /** Filtros exibidos ao lado da busca. */
  filters?: (table: TanTable<T>) => ReactNode;
  /** Controles exibidos na segunda linha da barra (ex.: estrela dos status). */
  controls?: ReactNode;
  /** Com esta função, a lista ganha a alternância entre tabela e galeria. */
  renderGrid?: (rows: T[]) => ReactNode;
  initialSorting?: SortingState;
  /** Ordenação controlada de fora (ex.: seletor "Ordenar por"). */
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  pageSize?: number;
}

const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function DataTable<T>({
  data,
  columns,
  noun,
  searchPlaceholder,
  searchText,
  filters,
  controls,
  renderGrid,
  initialSorting = [],
  sorting: controlledSorting,
  onSortingChange,
  pageSize = 50,
}: DataTableProps<T>) {
  const [innerSorting, setInnerSorting] = useState<SortingState>(initialSorting);
  const sorting = controlledSorting ?? innerSorting;
  const setSorting = (updater: SortingState | ((old: SortingState) => SortingState)) => {
    const next = typeof updater === "function" ? updater(sorting) : updater;
    if (onSortingChange) onSortingChange(next);
    else setInnerSorting(next);
  };
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [view, setView] = useState<View>("tabela");

  // Em telas de celular, listas com galeria abrem nela: os cartões são mais fáceis de ler que a tabela.
  useEffect(() => {
    if (renderGrid && window.matchMedia("(max-width: 639px)").matches) setView("galeria");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // TanStack Table não é compatível com a memoização automática; o componente não usa React Compiler.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters, globalFilter },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, _columnId, value: string) =>
      normalize(searchText(row.original)).includes(normalize(value)),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    autoResetPageIndex: true,
  });

  const total = table.getFilteredRowModel().rows.length;
  const rows = table.getRowModel().rows;
  const pageCount = table.getPageCount();
  const { pageIndex } = table.getState().pagination;
  const filtered = globalFilter !== "" || columnFilters.length > 0;
  const empty = (
    <div className="flex animate-fade-in flex-col items-center gap-3 rounded-xl border border-dashed border-border-strong px-4 py-12 text-center">
      <SearchX className="size-6 text-muted-foreground" aria-hidden />
      <div>
        <p className="font-medium">Nenhum resultado encontrado</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Confira a grafia da busca ou desmarque algum filtro para ver mais resultados.
        </p>
      </div>
      {filtered && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setGlobalFilter("");
            table.resetColumnFilters();
          }}
        >
          Limpar busca e filtros
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <label className="relative w-full @xl/main:w-64">
          <span className="sr-only">{searchPlaceholder}</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            value={globalFilter}
            onChange={(event) => setGlobalFilter(event.target.value)}
            placeholder={searchPlaceholder}
            className="pl-8"
          />
        </label>
        {filters?.(table)}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {controls}
        <p className="ml-auto text-sm text-muted-foreground tabular-nums" aria-live="polite">
          {total} {total === 1 ? noun.singular : noun.plural}
        </p>
        {renderGrid && (
          <Segmented<View>
            label="Modo de visualização"
            value={view}
            onChange={setView}
            options={[
              { value: "tabela", label: <Rows3 aria-hidden />, ariaLabel: "Tabela" },
              { value: "galeria", label: <LayoutGrid aria-hidden />, ariaLabel: "Galeria" },
            ]}
          />
        )}
      </div>

      {view === "galeria" && renderGrid ? (
        rows.length === 0 ? (
          empty
        ) : (
          renderGrid(rows.map((row) => row.original))
        )
      ) : rows.length === 0 ? (
        empty
      ) : (
        <Table aria-label={`Lista de ${noun.plural}`}>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-transparent">
                {group.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  const sorted = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      data-numeric={meta?.numeric || undefined}
                      aria-sort={
                        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined
                      }
                      className={cn(meta?.sticky && "sticky left-0 z-10 bg-card")}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-sm hover:text-foreground",
                            meta?.numeric && "flex-row-reverse",
                            sorted && "text-foreground",
                          )}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {sorted === "asc" ? (
                            <ArrowUp className="size-3.5" aria-hidden />
                          ) : sorted === "desc" ? (
                            <ArrowDown className="size-3.5" aria-hidden />
                          ) : (
                            <ArrowUpDown className="size-3.5 opacity-50" aria-hidden />
                          )}
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} className="group">
                {row.getVisibleCells().map((cell) => {
                  const meta = cell.column.columnDef.meta;
                  return (
                    <TableCell
                      key={cell.id}
                      data-numeric={meta?.numeric || undefined}
                      className={cn(meta?.sticky && "sticky left-0 z-10 bg-background group-hover:bg-card")}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {pageCount > 1 && (
        <div className="flex items-center justify-end gap-1 text-sm text-muted-foreground">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft aria-hidden />
            Anterior
          </Button>
          <span className="px-1 tabular-nums">
            {pageIndex + 1} / {pageCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Próxima
            <ChevronRight aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
