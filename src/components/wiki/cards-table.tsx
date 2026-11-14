"use client";

import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Check, Plus, SlidersHorizontal, Star } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { COMPARE_LIMIT, compareHref, useCompareSelection } from "@/lib/compare";
import { type BonusStage, setBonusTotal } from "@/lib/set-bonus";
import { cn } from "@/lib/utils";
import type { Card, CardClass, CardSetBonus, Stars } from "@/types/wiki";
import { BonusControl } from "./bonus-control";
import { ChipGroup, Segmented } from "./choice-group";
import { ClassBadge } from "./class-badge";
import { DataTable } from "./data-table";
import { InfoTip, LabelWithTip } from "./info-tip";
import { RarityBadge } from "./rarity";
import { StarFilter, starsFilterFn } from "./star-filter";
import { StatMeter } from "./stat-meter";

interface LevelRow {
  stars: Stars;
  ataque: number;
  vida: number;
  image?: string;
}

export type CardRow = Pick<
  Card,
  "slug" | "name" | "summary" | "class" | "obtainedFrom" | "stars" | "unobtainable" | "material"
> & {
  levels: LevelRow[];
  setBonuses: CardSetBonus[];
  jutsuNames: string[];
  activeJutsu?: string;
  hasPassive: boolean;
};

/**
 * Linha já resolvida para a estrela e o bônus escolhidos. A tabela guarda em cache os valores
 * de cada linha, então trocar a estrela precisa gerar linhas novas, não só colunas novas.
 */
type ResolvedRow = CardRow & {
  shownStars: Stars;
  ataque: number;
  vida: number;
  total: number;
  bonusAtaque: number;
  bonusVida: number;
  image?: string;
};

/** "max" mostra cada carta na maior estrela registrada. */
type StarChoice = Stars | "max";
type Availability = "todas" | "disponiveis" | "indisponiveis";
type Kind = "personagens" | "materiais" | "todas";
type SortKey = "total" | "ataque" | "vida" | "stars" | "name";
type CompareState = { selected: string[]; full: boolean; toggle: (slug: string) => void };

const CLASSES: CardClass[] = ["Ataque", "Defesa", "Cura", "Equilíbrio", "Híbrido"];
const SORT_LABELS: Record<SortKey, string> = {
  total: "Ataque + HP",
  ataque: "Ataque",
  vida: "HP",
  stars: "Raridade",
  name: "Nome",
};

const levelAt = (row: CardRow, stars: Stars) => row.levels.find((level) => level.stars === stars);

function CardThumb({ src, size }: { src?: string; size: "sm" | "lg" }) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={size === "sm" ? 32 : 256}
      height={size === "sm" ? 40 : 320}
      alt=""
      decoding="async"
      loading="lazy"
      className={
        size === "sm"
          ? "h-10 w-8 shrink-0 rounded-sm object-cover"
          : "zoom-img aspect-[4/5] w-full object-cover"
      }
    />
  );
}

/** Botão de marcar/desmarcar a carta para a comparação. */
function CompareToggle({
  name,
  checked,
  disabled,
  onToggle,
  className,
}: {
  name: string;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      aria-label={checked ? `Remover ${name} da comparação` : `Adicionar ${name} à comparação`}
      title={
        disabled && !checked
          ? `Limite de ${COMPARE_LIMIT} cartas na comparação`
          : checked
            ? "Remover da comparação"
            : "Adicionar à comparação"
      }
      disabled={disabled && !checked}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-md border transition-[background-color,border-color,color,transform] duration-150 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40",
        checked
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input bg-background text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {checked ? <Check className="size-3.5" aria-hidden /> : <Plus className="size-3.5" aria-hidden />}
    </button>
  );
}

function Stat({
  value,
  bonus,
  max,
  stat,
}: {
  value: number;
  bonus: number;
  max: number;
  stat: "ataque" | "vida";
}) {
  return (
    <span className="flex flex-col items-end gap-0.5">
      <StatMeter stat={stat} value={value} max={max} />
      {bonus > 0 && (
        <span className="text-[0.6875rem] text-muted-foreground tabular-nums">
          +{bonus.toLocaleString("pt-BR")} conj.
        </span>
      )}
    </span>
  );
}

function buildColumns(
  max: { ataque: number; vida: number },
  compare: CompareState,
): ColumnDef<ResolvedRow>[] {
  return [
    {
      accessorKey: "name",
      header: "Carta",
      meta: { sticky: true },
      sortingFn: (a, b) => a.original.name.localeCompare(b.original.name, "pt-BR"),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <CompareToggle
            name={row.original.name}
            checked={compare.selected.includes(row.original.slug)}
            disabled={compare.full}
            onToggle={() => compare.toggle(row.original.slug)}
          />
          <Link
            href={`/cartas/${row.original.slug}/`}
            className="flex items-center gap-3 font-medium whitespace-nowrap hover:text-primary"
          >
            <CardThumb src={row.original.image} size="sm" />
            {row.original.name}
          </Link>
        </div>
      ),
    },
    {
      accessorKey: "stars",
      header: "Raridade",
      sortDescFirst: true,
      filterFn: (row, _id, value: Stars[] | undefined) => starsFilterFn(row.original.stars, value),
      cell: ({ row }) => (
        <span className="flex items-center gap-1.5">
          <RarityBadge stars={row.original.stars} />
          {row.original.shownStars !== row.original.stars && (
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              em {row.original.shownStars}★
            </span>
          )}
        </span>
      ),
    },
    {
      accessorKey: "class",
      header: "Classe",
      filterFn: (row, _id, value: CardClass[] | undefined) =>
        !value?.length || value.includes(row.original.class),
      cell: ({ row }) => <ClassBadge value={row.original.class} />,
    },
    {
      accessorKey: "ataque",
      header: "Ataque",
      meta: { numeric: true },
      sortDescFirst: true,
      cell: ({ row }) => (
        <Stat stat="ataque" value={row.original.ataque} bonus={row.original.bonusAtaque} max={max.ataque} />
      ),
    },
    {
      accessorKey: "vida",
      header: "HP",
      meta: { numeric: true },
      sortDescFirst: true,
      cell: ({ row }) => (
        <Stat stat="vida" value={row.original.vida} bonus={row.original.bonusVida} max={max.vida} />
      ),
    },
    {
      accessorKey: "total",
      header: "Ataque + HP",
      meta: { numeric: true },
      sortDescFirst: true,
      cell: ({ getValue }) => (
        <span className="font-medium tabular-nums">{getValue<number>().toLocaleString("pt-BR")}</span>
      ),
    },
    {
      accessorKey: "obtainedFrom",
      header: "Obtenção",
      cell: ({ getValue }) => (
        <span
          className="block max-w-56 truncate text-muted-foreground"
          title={getValue<string | undefined>()}
        >
          {getValue<string | undefined>() ?? "—"}
        </span>
      ),
    },
  ];
}

function CardGallery({
  rows,
  max,
  compare,
}: {
  rows: ResolvedRow[];
  max: { ataque: number; vida: number };
  compare: CompareState;
}) {
  return (
    <ul className="stagger grid grid-cols-2 gap-3 @xl/main:grid-cols-3 @3xl/main:grid-cols-4 @6xl/main:grid-cols-5">
      {rows.map((row, index) => (
        <li key={row.slug} className="relative" style={{ "--i": index } as CSSProperties}>
          <Link
            href={`/cartas/${row.slug}/`}
            className="lift group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-2.5"
          >
            <span className="block overflow-hidden rounded-lg">
              <CardThumb src={row.image} size="lg" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-2 px-0.5">
              <div>
                <p className="truncate font-semibold group-hover:text-primary">{row.name}</p>
                <p className="mt-0.5 flex items-center gap-2">
                  <RarityBadge stars={row.shownStars} />
                  <ClassBadge value={row.class} className="text-xs text-muted-foreground" />
                </p>
              </div>
              <dl className="mt-auto grid grid-cols-2 gap-x-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">Ataque</dt>
                  <dd>
                    <StatMeter
                      stat="ataque"
                      value={row.ataque}
                      max={max.ataque}
                      className="min-w-0 items-start"
                    />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">HP</dt>
                  <dd>
                    <StatMeter stat="vida" value={row.vida} max={max.vida} className="min-w-0 items-start" />
                  </dd>
                </div>
              </dl>
            </div>
          </Link>
          <CompareToggle
            name={row.name}
            checked={compare.selected.includes(row.slug)}
            disabled={compare.full}
            onToggle={() => compare.toggle(row.slug)}
            className="absolute top-4 right-4 shadow-[var(--shadow-popover)]"
          />
        </li>
      ))}
    </ul>
  );
}

/** Barra fixa com as cartas marcadas e o atalho para a comparação. */
function CompareBar({ slugs, names, onClear }: { slugs: string[]; names: string[]; onClear: () => void }) {
  const ready = slugs.length >= 2;
  return (
    <div className="sticky bottom-3 z-20 mt-4 flex animate-slide-up flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-popover/90 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur-md">
      <p className="min-w-0 flex-1 text-sm">
        <span className="font-semibold tabular-nums">
          {slugs.length}/{COMPARE_LIMIT}
        </span>{" "}
        <span className="text-muted-foreground">
          {names.join(", ")}
          {!ready && " · marque mais uma carta para comparar"}
        </span>
      </p>
      <Button variant="ghost" size="sm" onClick={onClear}>
        Limpar
      </Button>
      {ready ? (
        <Button asChild size="sm">
          <Link href={compareHref(slugs)}>Comparar</Link>
        </Button>
      ) : (
        <Button size="sm" disabled>
          Comparar
        </Button>
      )}
    </div>
  );
}

export function CardsTable({ data }: { data: CardRow[] }) {
  const starOptions = useMemo(
    () =>
      [...new Set(data.flatMap((row) => row.levels.map((level) => level.stars)))].sort(
        (a, b) => a - b,
      ) as Stars[],
    [data],
  );
  const [choice, setChoice] = useState<StarChoice>("max");
  const [withBonus, setWithBonus] = useState(false);
  const [stage, setStage] = useState<BonusStage>("6");
  const [availability, setAvailability] = useState<Availability>("todas");
  const [kind, setKind] = useState<Kind>("personagens");
  const [jutsu, setJutsu] = useState("");
  const [passiveOnly, setPassiveOnly] = useState(false);
  const [moreFilters, setMoreFilters] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([{ id: "total", desc: true }]);
  const { selected, toggle, clear, full } = useCompareSelection();

  const jutsuOptions = useMemo(
    () =>
      [...new Set(data.flatMap((row) => (row.activeJutsu ? [row.activeJutsu] : [])))].sort((a, b) =>
        a.localeCompare(b, "pt-BR"),
      ),
    [data],
  );

  // Estrela e bônus resolvidos + filtros que não dependem de uma coluna da tabela.
  const rows = useMemo<ResolvedRow[]>(
    () =>
      data.flatMap((row) => {
        if (kind === "personagens" && row.material) return [];
        if (kind === "materiais" && !row.material) return [];
        if (availability === "disponiveis" && row.unobtainable) return [];
        if (availability === "indisponiveis" && !row.unobtainable) return [];
        if (jutsu && row.activeJutsu !== jutsu) return [];
        if (passiveOnly && !row.hasPassive) return [];
        const level = choice === "max" ? row.levels.at(-1) : levelAt(row, choice);
        if (!level) return [];
        const bonus = withBonus ? setBonusTotal(row.setBonuses, stage, level.stars) : { ataque: 0, vida: 0 };
        const ataque = level.ataque + bonus.ataque;
        const vida = level.vida + bonus.vida;
        return [
          {
            ...row,
            shownStars: level.stars,
            ataque,
            vida,
            total: ataque + vida,
            bonusAtaque: bonus.ataque,
            bonusVida: bonus.vida,
            image: level.image,
          },
        ];
      }),
    [data, choice, withBonus, stage, availability, kind, jutsu, passiveOnly],
  );
  const max = useMemo(
    () => ({
      ataque: Math.max(0, ...rows.map((row) => row.ataque)),
      vida: Math.max(0, ...rows.map((row) => row.vida)),
    }),
    [rows],
  );
  const compare = useMemo<CompareState>(() => ({ selected, full, toggle }), [selected, full, toggle]);
  const columns = useMemo(() => buildColumns(max, compare), [max, compare]);
  const rarities = useMemo(
    () => [...new Set(data.map((row) => row.stars))].sort((a, b) => a - b) as Stars[],
    [data],
  );
  const available = CLASSES.filter((value) => data.some((row) => row.class === value));
  const extraActive = [availability !== "todas", kind !== "personagens", jutsu !== "", passiveOnly].filter(
    Boolean,
  ).length;
  const sortKey = (sorting[0]?.id ?? "total") as SortKey;
  const sortDesc = sorting[0]?.desc ?? true;
  const selectedNames = selected.map((slug) => data.find((row) => row.slug === slug)?.name ?? slug);

  return (
    <>
      <DataTable
        data={rows}
        columns={columns}
        noun={{ singular: "carta", plural: "cartas" }}
        searchPlaceholder="Buscar carta, jutsu ou obtenção"
        searchText={(row) =>
          `${row.name} ${row.summary} ${row.class} ${row.obtainedFrom ?? ""} ${row.jutsuNames.join(" ")}`
        }
        sorting={sorting}
        onSortingChange={setSorting}
        filters={(table) => {
          const classColumn = table.getColumn("class");
          return (
            <>
              <StarFilter column={table.getColumn("stars")} values={rarities} />
              <ChipGroup<CardClass>
                label="Filtrar por classe"
                value={(classColumn?.getFilterValue() as CardClass[] | undefined) ?? []}
                onChange={(value) => classColumn?.setFilterValue(value.length ? value : undefined)}
                options={available.map((value) => ({
                  value,
                  label: <ClassBadge value={value} className="[&_svg]:text-current" />,
                }))}
              />
              <Button
                variant="outline"
                size="sm"
                aria-expanded={moreFilters}
                onClick={() => setMoreFilters((open) => !open)}
              >
                <SlidersHorizontal aria-hidden />
                Mais filtros
                {extraActive > 0 && (
                  <span className="rounded-sm bg-primary px-1 text-[0.6875rem] text-primary-foreground tabular-nums">
                    {extraActive}
                  </span>
                )}
              </Button>
              {moreFilters && (
                <div className="grid w-full animate-fade-up gap-4 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)] @3xl/main:grid-cols-2">
                  <div className="grid gap-1.5 text-sm">
                    <LabelWithTip term="material" className="text-muted-foreground">
                      Tipo
                    </LabelWithTip>
                    <Segmented<Kind>
                      label="Tipo de carta"
                      value={kind}
                      onChange={setKind}
                      options={[
                        { value: "personagens", label: "Personagens" },
                        { value: "materiais", label: "Materiais" },
                        { value: "todas", label: "Todas" },
                      ]}
                    />
                  </div>
                  <div className="grid gap-1.5 text-sm">
                    <LabelWithTip term="indisponivel" className="text-muted-foreground">
                      Obtenção
                    </LabelWithTip>
                    <Segmented<Availability>
                      label="Disponibilidade"
                      value={availability}
                      onChange={setAvailability}
                      options={[
                        { value: "todas", label: "Todas" },
                        { value: "disponiveis", label: "Obtíveis" },
                        { value: "indisponiveis", label: "Indisponíveis" },
                      ]}
                    />
                  </div>
                  <label className="grid gap-1.5 text-sm">
                    <span className="text-muted-foreground">Jutsu ativo</span>
                    <select
                      value={jutsu}
                      onChange={(event) => setJutsu(event.target.value)}
                      className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-2.5 text-sm"
                    >
                      <option value="">Todos</option>
                      {jutsuOptions.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="grid gap-1.5 text-sm">
                    <LabelWithTip term="passiva" className="text-muted-foreground">
                      Habilidades
                    </LabelWithTip>
                    <ChipGroup<"passiva">
                      label="Habilidades"
                      value={passiveOnly ? ["passiva"] : []}
                      onChange={(value) => setPassiveOnly(value.length > 0)}
                      options={[{ value: "passiva", label: "Com habilidade passiva" }]}
                    />
                  </div>
                  {extraActive > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="justify-self-start"
                      onClick={() => {
                        setKind("personagens");
                        setAvailability("todas");
                        setJutsu("");
                        setPassiveOnly(false);
                      }}
                    >
                      Limpar estes filtros
                    </Button>
                  )}
                </div>
              )}
            </>
          );
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <LabelWithTip term="status-em" className="text-sm text-muted-foreground">
                Status em
              </LabelWithTip>
              <Segmented<StarChoice>
                label="Estrela dos status exibidos"
                value={choice}
                onChange={setChoice}
                options={[
                  { value: "max", label: "Máx.", ariaLabel: "Estrela máxima de cada carta" },
                  ...starOptions.map((value) => ({
                    value,
                    label: (
                      <>
                        {value}
                        <Star className="fill-current" strokeWidth={0} aria-hidden />
                      </>
                    ),
                    ariaLabel: `${value} estrelas`,
                  })),
                ]}
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Ordenar por</span>
                <select
                  value={sortKey}
                  onChange={(event) =>
                    setSorting([{ id: event.target.value, desc: event.target.value !== "name" }])
                  }
                  className="h-8 rounded-md border border-input bg-background px-2 text-sm transition-colors hover:border-border-strong"
                >
                  {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
                    <option key={key} value={key}>
                      {SORT_LABELS[key]}
                    </option>
                  ))}
                </select>
              </label>
              {sortKey === "total" && <InfoTip term="ataque-hp" />}
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={
                  sortDesc
                    ? "Ordem decrescente; mudar para crescente"
                    : "Ordem crescente; mudar para decrescente"
                }
                onClick={() => setSorting([{ id: sortKey, desc: !sortDesc }])}
              >
                {sortDesc ? <ArrowDownWideNarrow aria-hidden /> : <ArrowUpNarrowWide aria-hidden />}
              </Button>
            </div>
            <BonusControl
              enabled={withBonus}
              onEnabledChange={setWithBonus}
              stage={stage}
              onStageChange={setStage}
            />
          </div>
        }
        renderGrid={(visible) => <CardGallery rows={visible} max={max} compare={compare} />}
      />
      {selected.length > 0 && <CompareBar slugs={selected} names={selectedNames} onClear={clear} />}
    </>
  );
}
