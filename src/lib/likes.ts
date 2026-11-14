"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Curtidas das cartas, vindas da API do Worker (worker/index.ts). As páginas são estáticas,
 * então os números chegam depois do carregamento. Um único estado é compartilhado pela página
 * inteira: o botão da carta, a coluna da tabela e o destaque leem e atualizam o mesmo valor.
 *
 * Sem a API (ex.: `next dev`, que não roda o Worker), o estado fica "unavailable" e os
 * componentes mostram as curtidas como indisponíveis em vez de quebrar.
 */
export interface LikesState {
  status: "loading" | "ready" | "unavailable";
  counts: Record<string, number>;
  liked: ReadonlySet<string>;
  /** Cartas com uma curtida sendo enviada. */
  pending: ReadonlySet<string>;
  /** Mensagem do último erro ao curtir, se houver. */
  error?: string;
}

const INITIAL: LikesState = { status: "loading", counts: {}, liked: new Set(), pending: new Set() };

let state = INITIAL;
let started = false;
const listeners = new Set<() => void>();

function setState(next: Partial<LikesState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

async function load() {
  if (started) return;
  started = true;
  try {
    const response = await fetch("/api/likes", { headers: { Accept: "application/json" } });
    if (!response.ok || !response.headers.get("Content-Type")?.includes("application/json")) {
      throw new Error(String(response.status));
    }
    const data = (await response.json()) as { counts: Record<string, number>; liked: string[] };
    setState({ status: "ready", counts: data.counts, liked: new Set(data.liked) });
  } catch {
    setState({ status: "unavailable" });
  }
}

/** Curte ou descurte a carta. Atualiza na hora e desfaz se a API recusar. */
export async function toggleLike(slug: string) {
  if (state.status !== "ready" || state.pending.has(slug)) return;
  const before = { counts: state.counts, liked: state.liked };
  const wasLiked = state.liked.has(slug);
  const liked = new Set(state.liked);
  if (wasLiked) liked.delete(slug);
  else liked.add(slug);
  setState({
    liked,
    counts: { ...state.counts, [slug]: Math.max(0, (state.counts[slug] ?? 0) + (wasLiked ? -1 : 1)) },
    pending: new Set(state.pending).add(slug),
    error: undefined,
  });

  const done = () => {
    const pending = new Set(state.pending);
    pending.delete(slug);
    return pending;
  };
  try {
    const response = await fetch(`/api/likes/${encodeURIComponent(slug)}`, {
      method: wasLiked ? "DELETE" : "POST",
    });
    const data = (await response.json().catch(() => ({}))) as {
      count?: number;
      liked?: boolean;
      error?: string;
    };
    if (!response.ok) throw new Error(data.error ?? "Não foi possível registrar a curtida.");
    const confirmed = new Set(state.liked);
    if (data.liked) confirmed.add(slug);
    else confirmed.delete(slug);
    setState({ counts: { ...state.counts, [slug]: data.count ?? 0 }, liked: confirmed, pending: done() });
  } catch (cause) {
    setState({
      ...before,
      pending: done(),
      error: cause instanceof Error ? cause.message : "Não foi possível registrar a curtida.",
    });
  }
}

export function useLikes(): LikesState {
  useEffect(() => {
    void load();
  }, []);
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}
