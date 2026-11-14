"use client";

import { Search } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";
import { OPEN_SEARCH_EVENT } from "./search-dialog";

/** Campo de busca grande (página inicial). Abre o mesmo diálogo da barra superior. */
export function SearchTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
      className={cn(
        "group flex h-12 w-full items-center gap-3 rounded-lg border border-input/70 bg-background/90 px-4 text-left text-md text-muted-foreground shadow-[var(--shadow-card)] backdrop-blur transition-[border-color,box-shadow,color] hover:border-primary/60 hover:text-foreground hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      <Search className="size-5 shrink-0 text-primary" aria-hidden />
      <span className="flex-1 truncate">Procure uma carta, item ou termo do jogo</span>
      <span className="hidden items-center gap-0.5 sm:flex" aria-hidden>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}
