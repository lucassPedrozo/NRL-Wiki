"use client";

import { Command } from "cmdk";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { SectionIcon } from "@/components/wiki/section-icon";
import { cn } from "@/lib/utils";
import type { SearchEntry, SearchKind } from "@/types/wiki";

const GROUPS: Record<SearchKind, { label: string; icon: string }> = {
  carta: { label: "Cartas", icon: "cartas" },
  equipamento: { label: "Equipamentos", icon: "equipamentos" },
  set: { label: "Sets", icon: "sets" },
  bijuu: { label: "Bijuus", icon: "bijuus" },
  runa: { label: "Runas", icon: "runas" },
  item: { label: "Itens", icon: "itens" },
  pet: { label: "Pets", icon: "pets" },
  guia: { label: "Guias", icon: "guias" },
  termo: { label: "Glossário", icon: "glossario" },
};

/** Atalhos mostrados antes de digitar, pensados para quem chega pela primeira vez. */
const SUGGESTIONS = [
  { title: "Ver todas as cartas", href: "/cartas/", icon: "cartas" },
  { title: "Como evoluir uma carta", href: "/guias/melhoria-de-cartas/", icon: "melhoria-de-cartas" },
  { title: "Comparar cartas lado a lado", href: "/cartas/comparar/", icon: "cartas" },
  { title: "O que significa cada termo", href: "/glossario/", icon: "glossario" },
  { title: "Códigos de resgate", href: "/guias/codigos/", icon: "codigos" },
];

/** Evento global para abrir a busca a partir de qualquer botão da página. */
export const OPEN_SEARCH_EVENT = "nrl:open-search";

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

const itemClass =
  "group/item flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors data-[selected=true]:bg-accent";

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);

  const openDialog = useCallback(() => {
    setQuery("");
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
    window.addEventListener(OPEN_SEARCH_EVENT, openDialog);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_SEARCH_EVENT, openDialog);
    };
  }, [openDialog]);

  const groups = useMemo(() => {
    const map = new Map<SearchKind, SearchEntry[]>();
    for (const entry of entries ?? []) map.set(entry.kind, [...(map.get(entry.kind) ?? []), entry]);
    return [...map.entries()];
  }, [entries]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };
  const typing = query.trim().length > 0;

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Buscar na wiki"
        className="flex h-8 items-center gap-2 rounded-md border border-input/60 bg-card px-2 text-sm text-muted-foreground transition-[color,border-color,box-shadow] hover:border-input hover:text-foreground hover:shadow-[var(--shadow-card)] sm:w-64 sm:px-2.5"
      >
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="hidden truncate sm:inline">Buscar na wiki</span>
        <span className="ml-auto hidden items-center gap-0.5 sm:flex" aria-hidden>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Buscar na wiki</DialogTitle>
          <DialogDescription className="sr-only">
            Digite para filtrar cartas, equipamentos, bijuus, runas, itens, guias e termos do glossário.
          </DialogDescription>
          <Command
            filter={filter}
            loop
            shouldFilter={typing}
            className="flex max-h-[min(34rem,72vh)] flex-col"
          >
            <div className="flex items-center gap-2.5 border-b border-border px-4">
              <Search className="size-4 shrink-0 text-primary" aria-hidden />
              <Command.Input
                autoFocus
                value={query}
                onValueChange={setQuery}
                placeholder="Digite o nome de uma carta, item ou termo…"
                className="h-13 w-full bg-transparent text-md outline-none placeholder:text-muted-foreground"
              />
              <Kbd aria-hidden>Esc</Kbd>
            </div>
            <Command.List className="overflow-y-auto overscroll-contain p-2">
              {!typing ? (
                <Command.Group
                  heading="Sugestões"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-1.5 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:eyebrow"
                >
                  {SUGGESTIONS.map((item) => (
                    <Command.Item
                      key={item.href}
                      value={`sugestao ${item.href}`}
                      onSelect={() => go(item.href)}
                      className={itemClass}
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground group-data-[selected=true]/item:text-primary">
                        <SectionIcon name={item.icon} className="size-3.5" />
                      </span>
                      <span className="flex-1 truncate">{item.title}</span>
                      <ArrowRight
                        className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]/item:opacity-100"
                        aria-hidden
                      />
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : entries === null ? (
                <Command.Loading>
                  <p className="px-2 py-8 text-center text-sm text-muted-foreground">Carregando…</p>
                </Command.Loading>
              ) : (
                <>
                  <Command.Empty className="px-2 py-10 text-center text-sm text-muted-foreground">
                    <p className="font-medium text-foreground">Nada encontrado para “{query.trim()}”.</p>
                    <p className="mt-1">Confira a grafia ou tente só parte do nome, como “naruto”.</p>
                  </Command.Empty>
                  {groups.map(([kind, items]) => (
                    <Command.Group
                      key={kind}
                      heading={GROUPS[kind].label}
                      className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:eyebrow"
                    >
                      {items.map((entry) => (
                        <Command.Item
                          key={entry.href}
                          value={entry.href}
                          keywords={[entry.title, entry.detail, entry.keywords]}
                          onSelect={() => go(entry.href)}
                          className={itemClass}
                        >
                          <SectionIcon
                            name={GROUPS[kind].icon}
                            className="size-4 shrink-0 text-muted-foreground group-data-[selected=true]/item:text-primary"
                          />
                          <span className="flex-1 truncate">{entry.title}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">{entry.detail}</span>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))}
                </>
              )}
            </Command.List>
            <div
              className={cn(
                "hidden items-center gap-4 border-t border-border bg-card/60 px-4 py-2 text-xs text-muted-foreground sm:flex",
              )}
              aria-hidden
            >
              <span className="flex items-center gap-1.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
                navegar
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>
                  <CornerDownLeft className="size-3" />
                </Kbd>
                abrir
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>Esc</Kbd>
                fechar
              </span>
            </div>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
