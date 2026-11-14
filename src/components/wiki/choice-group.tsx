"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Option<V> {
  value: V;
  label: ReactNode;
  /** Nome acessível quando o rótulo visual é só um ícone ou símbolo. */
  ariaLabel?: string;
}

const itemClass =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-150 outline-none focus-visible:ring-2 active:scale-[0.96] focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 [&_svg]:shrink-0";

/**
 * Seleção única em botões segmentados (ex.: estrela exibida, modo de visualização).
 * Semântica de radiogroup: o valor ativo é anunciado como marcado.
 */
export function Segmented<V extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled,
  className,
}: {
  label: string;
  options: Option<V>[];
  value: V;
  onChange: (value: V) => void;
  /** Mantém o controle no lugar, acinzentado, para o layout não mudar quando ele for liberado. */
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={cn(
        "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg border border-border bg-card p-0.5 transition-opacity duration-150 aria-disabled:opacity-50",
        className,
      )}
    >
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={option.ariaLabel}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              itemClass,
              "disabled:opacity-100",
              checked
                ? "bg-accent text-foreground shadow-[inset_0_0_0_1px_var(--border-strong)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** Filtro com seleção múltipla em chips. Sem seleção, nada é filtrado. */
export function ChipGroup<V extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: Option<V>[];
  value: V[];
  onChange: (value: V[]) => void;
  className?: string;
}) {
  const toggle = (option: V) =>
    onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);

  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {options.map((option) => {
        const pressed = value.includes(option.value);
        return (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={pressed}
            aria-label={option.ariaLabel}
            onClick={() => toggle(option.value)}
            className={cn(
              itemClass,
              "border",
              pressed
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-muted-foreground hover:border-input hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
      <button
        type="button"
        disabled={value.length === 0}
        onClick={() => onChange([])}
        className={cn(itemClass, "text-muted-foreground hover:text-foreground")}
      >
        Limpar
      </button>
    </div>
  );
}
