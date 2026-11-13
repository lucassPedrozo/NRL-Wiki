"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Máximo de cartas lado a lado na comparação. */
export const COMPARE_LIMIT = 4;
const KEY = "nrl-comparar";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next.slice(0, COMPARE_LIMIT);
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Sem armazenamento (aba privada, bloqueio): a seleção vale só nesta página.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const EMPTY: string[] = [];

/** Cartas escolhidas para comparar, guardadas no navegador entre páginas. */
export function useCompareSelection() {
  const selected = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((slug: string) => {
    const current = read();
    if (current.includes(slug)) write(current.filter((s) => s !== slug));
    else if (current.length < COMPARE_LIMIT) write([...current, slug]);
  }, []);
  const set = useCallback((slugs: string[]) => write(slugs), []);
  const clear = useCallback(() => write([]), []);
  return { selected, toggle, set, clear, full: selected.length >= COMPARE_LIMIT };
}

export function compareHref(slugs: string[]) {
  return `/cartas/comparar/?c=${slugs.map(encodeURIComponent).join(",")}`;
}
