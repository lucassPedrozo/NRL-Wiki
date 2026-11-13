import { Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Caixa de destaque para regras e observações do jogo. */
export function Callout({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn("flex gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm", className)}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0 space-y-1">
        <p className="font-semibold">{title}</p>
        <div className="max-w-[68ch] text-muted-foreground [&_a]:text-primary">{children}</div>
      </div>
    </div>
  );
}
