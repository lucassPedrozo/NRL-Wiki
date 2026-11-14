import { Hammer } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Lugar de uma lista ou seção que ainda não foi mapeada no jogo. A wiki não inventa nomes nem
 * números: enquanto não houver dados confirmados, a seção mostra este aviso.
 */
export function InDevelopment({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-xl border border-dashed border-border-strong px-4 py-12 text-center",
        className,
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Hammer className="size-5" aria-hidden />
      </span>
      <div>
        <p className="font-semibold">Em desenvolvimento</p>
        <p className="mx-auto mt-1 max-w-[52ch] text-sm text-muted-foreground">
          {children ??
            "Esta seção ainda não foi mapeada no jogo. Os nomes e valores entram aqui assim que forem confirmados."}
        </p>
      </div>
    </div>
  );
}
