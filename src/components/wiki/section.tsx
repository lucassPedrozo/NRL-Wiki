import type { ReactNode } from "react";
import { slugify } from "@/lib/slugify";
import { cn } from "@/lib/utils";

/**
 * Seção de página com âncora derivada do título. Padroniza o espaçamento entre seções
 * (mais espaço acima do título do que abaixo) e o estilo do h2 em toda a wiki.
 */
export function Section({
  title,
  id,
  action,
  children,
  className,
}: {
  title: string;
  id?: string;
  /** Link ou controle alinhado à direita do título. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const anchor = id ?? slugify(title);
  return (
    <section aria-labelledby={anchor} className={cn("mt-12 first:mt-0", className)}>
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-border pb-2">
        <h2 id={anchor} className="text-xl">
          {title}
        </h2>
        {action && <div className="shrink-0 text-sm">{action}</div>}
      </div>
      {children}
    </section>
  );
}
