"use client";

import { ArrowRight, CircleHelp } from "lucide-react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type GlossaryKey, glossaryTerm } from "@/lib/glossary";
import { cn } from "@/lib/utils";

/**
 * Botão "?" ao lado de um termo do jogo. Abre com clique ou toque (funciona no celular, ao
 * contrário de um tooltip de hover) e mostra a definição do glossário.
 */
export function InfoTip({ term, className }: { term: GlossaryKey; className?: string }) {
  const entry = glossaryTerm(term);
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`O que é “${entry.term}”?`}
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-full align-middle text-muted-foreground/80 transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent data-[state=open]:text-foreground",
          className,
        )}
      >
        <CircleHelp className="size-3.5" aria-hidden />
      </PopoverTrigger>
      <PopoverContent side="top">
        <p className="font-semibold">{entry.term}</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{entry.short}</p>
        <Link
          href={entry.href ?? "/glossario/"}
          className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          {entry.href ? "Saber mais" : "Ver glossário"}
          <ArrowRight className="size-3" aria-hidden />
        </Link>
      </PopoverContent>
    </Popover>
  );
}

/** Rótulo com a dica logo depois. */
export function LabelWithTip({
  children,
  term,
  className,
}: {
  children: React.ReactNode;
  term: GlossaryKey;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      {children}
      <InfoTip term={term} />
    </span>
  );
}
