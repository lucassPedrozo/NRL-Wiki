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
import { type ReactNode, useEffect, useRef, useState } from "react";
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
    /**
     * Fração da largura da tabela (ex.: "14%"). Quando as colunas definem a largura, a tabela usa
     * layout fixo: o espaço fica distribuído por igual em vez de se acumular numa coluna só.
     */
    width?: string;
  }
}

type View = "tabela" | "galeria";

const PAGE_SIZES = [20, 50, 100];

/** Páginas exibidas na paginação: primeira, última e vizinhas da atual, com reticências entre elas. */
function pageItems(current: number, count: number): (number | "gap")[] {
  const pages = new Set([0, count - 1, current - 1, current, current + 1]);
  const sorted = [...pages].filter((page) => page >= 0 && page < count).sort((a, b) => a - b);
  return sorted.flatMap((page, index) =>
    index > 0 && page - sorted[index - 1]! > 1 ? (["gap", page] as const) : [page],
  );
}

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
  pageSize = 20,
}: DataTableProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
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
  const { pageSize: currentPageSize } = table.getState().pagination;
  const firstShown = total === 0 ? 0 : pageIndex * currentPageSize + 1;
  const lastShown = Math.min(total, (pageIndex + 1) * currentPageSize);
  const filtered = globalFilter !== "" || columnFilters.length > 0;
  const fixedLayout = columns.some((column) => column.meta?.width);

  // Ao trocar de página, volta ao topo da lista se ele tiver saído da tela.
  const goToPage = (page: number) => {
    table.setPageIndex(page);
    const top = rootRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) rootRef.current?.scrollIntoView({ block: "start" });
  };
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
    <div ref={rootRef} className="scroll-mt-20 space-y-4">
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

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
        <Table
          aria-label={`Lista de ${noun.plural}`}
          className={cn(fixedLayout && "min-w-[64rem] table-fixed")}
        >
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
                      className={cn(meta?.sticky && "sticky left-0 z-10 bg-muted")}
                      style={meta?.width ? { width: meta.width } : undefined}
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
                      className={cn(
                        meta?.sticky && "sticky left-0 z-10 bg-card transition-colors group-hover:bg-muted",
                      )}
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

      {total > 0 && (
        <nav
          aria-label="Paginação"
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-sm text-muted-foreground"
        >
          <p className="tabular-nums">
            {firstShown}–{lastShown} de {total} {total === 1 ? noun.singular : noun.plural}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <label className="flex items-center gap-2">
              Por página
              <select
                value={currentPageSize}
                onChange={(event) => table.setPageSize(Number(event.target.value))}
                className="h-8 rounded-md border border-input bg-background px-2 text-sm text-foreground transition-colors hover:border-border-strong"
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Página anterior"
                onClick={() => goToPage(pageIndex - 1)}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronLeft aria-hidden />
              </Button>
              {pageItems(pageIndex, Math.max(pageCount, 1)).map((item, index) =>
                item === "gap" ? (
                  <span key={`gap-${index}`} aria-hidden className="w-6 text-center">
                    …
                  </span>
                ) : (
                  <Button
                    key={item}
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Página ${item + 1}`}
                    aria-current={item === pageIndex ? "page" : undefined}
                    onClick={() => goToPage(item)}
                    className="tabular-nums aria-[current=page]:bg-accent aria-[current=page]:text-foreground aria-[current=page]:shadow-[inset_0_0_0_1px_var(--border-strong)]"
                  >
                    {item + 1}
                  </Button>
                ),
              )}
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Próxima página"
                onClick={() => goToPage(pageIndex + 1)}
                disabled={!table.getCanNextPage()}
              >
                <ChevronRight aria-hidden />
              </Button>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
