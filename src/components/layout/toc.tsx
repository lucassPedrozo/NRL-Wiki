import { cn } from "@/lib/utils";
import type { TocEntry } from "@/types/wiki";

/** Sumário lateral das páginas longas. Aparece a partir de 1280px. */
export function Toc({ entries }: { entries: TocEntry[] }) {
  if (entries.length < 2) return null;
  return (
    <nav
      aria-label="Nesta página"
      className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-48 shrink-0 self-start overflow-y-auto @5xl/main:block"
    >
      <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Nesta página</p>
      <ul className="space-y-1.5 border-l border-border text-sm">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn(
                "block text-muted-foreground transition-colors hover:text-foreground",
                entry.level === 3 ? "pl-6" : "pl-3",
              )}
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
