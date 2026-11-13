"use client";

import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import type { SearchEntry, SearchKind } from "@/types/wiki";

const GROUP_LABELS: Record<SearchKind, string> = {
  carta: "Cartas",
  equipamento: "Equipamentos",
  set: "Sets",
  bijuu: "Bijuus",
  runa: "Runas",
  item: "Itens",
  guia: "Guias",
};

const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Ranqueia por título antes das palavras-chave e ignora acentos ("formacao" encontra "Formação"). */
function filter(_value: string, search: string, keywords: string[] = []) {
  const terms = normalize(search).split(/\s+/).filter(Boolean);
  const [title = "", ...rest] = keywords.map(normalize);
  const haystack = `${title} ${rest.join(" ")}`;
  if (!terms.every((term) => haystack.includes(term))) return 0;
  if (title.startsWith(terms[0] ?? "")) return 1;
  if (terms.every((term) => title.includes(term))) return 0.8;
  return 0.4;
}

let indexPromise: Promise<SearchEntry[]> | undefined;

/** O índice (public/search-index.json) é baixado só na primeira abertura e fica em memória. */
function loadIndex() {
  indexPromise ??= fetch("/search-index.json")
    .then((response) => (response.ok ? (response.json() as Promise<SearchEntry[]>) : []))
    .catch(() => {
      indexPromise = undefined;
      return [];
    });
  return indexPromise;
}

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);

  const openDialog = useCallback(() => {
    setOpen(true);
    void loadIndex().then(setEntries);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        openDialog();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openDialog]);

  const groups = useMemo(() => {
    const map = new Map<SearchKind, SearchEntry[]>();
    for (const entry of entries ?? []) map.set(entry.kind, [...(map.get(entry.kind) ?? []), entry]);
    return [...map.entries()];
  }, [entries]);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Buscar na wiki"
        className="flex h-8 items-center gap-2 rounded border border-input bg-card px-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:w-60 sm:px-2.5"
      >
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="hidden sm:inline">Buscar na wiki</span>
        <span className="ml-auto hidden items-center gap-0.5 sm:flex" aria-hidden>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Buscar na wiki</DialogTitle>
          <DialogDescription className="sr-only">
            Digite para filtrar cartas, equipamentos, bijuus, runas, itens e guias.
          </DialogDescription>
          <Command filter={filter} loop className="flex max-h-[min(32rem,70vh)] flex-col">
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <Command.Input
                autoFocus
                placeholder="Cartas, equipamentos, guias…"
                className="h-11 w-full bg-transparent text-md outline-none placeholder:text-muted-foreground"
              />
              <Kbd aria-hidden>Esc</Kbd>
            </div>
            <Command.List className="overflow-y-auto overscroll-contain p-1.5">
              {entries === null ? (
                <Command.Loading>
                  <p className="px-2 py-6 text-center text-sm text-muted-foreground">Carregando índice…</p>
                </Command.Loading>
              ) : (
                <Command.Empty className="px-2 py-6 text-center text-sm text-muted-foreground">
                  Nada encontrado. Tente outro termo.
                </Command.Empty>
              )}
              {groups.map(([kind, items]) => (
                <Command.Group
                  key={kind}
                  heading={GROUP_LABELS[kind]}
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2.5 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:uppercase"
                >
                  {items.map((entry) => (
                    <Command.Item
                      key={entry.href}
                      value={entry.href}
                      keywords={[entry.title, entry.detail, entry.keywords]}
                      onSelect={() => {
                        setOpen(false);
                        router.push(entry.href);
                      }}
                      className="flex cursor-pointer items-baseline justify-between gap-4 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-muted"
                    >
                      <span className="truncate">{entry.title}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">{entry.detail}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
