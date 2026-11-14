import type { ReactNode } from "react";
import type { GlossaryKey } from "@/lib/glossary";
import { slugify } from "@/lib/slugify";
import { cn } from "@/lib/utils";
import { InfoTip } from "./info-tip";

/**
 * Seção de página com âncora derivada do título. Padroniza o espaçamento entre seções
 * (mais espaço acima do título do que abaixo) e o estilo do h2 em toda a wiki.
 */
export function Section({
  title,
  id,
  description,
  hint,
  action,
  children,
  className,
}: {
  title: string;
  id?: string;
  /** Frase curta abaixo do título, explicando para que serve a seção. */
  description?: ReactNode;
  /** Termo do glossário explicado no botão "?" ao lado do título. */
  hint?: GlossaryKey;
  /** Link ou controle alinhado à direita do título. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const anchor = id ?? slugify(title);
  return (
    <section aria-labelledby={anchor} className={cn("reveal mt-14 first:mt-0", className)}>
      <div className="mb-5 border-b border-border pb-2.5">
        <div className="flex items-end justify-between gap-4">
          <h2 id={anchor} className="flex items-center gap-1.5 text-xl">
            {title}
            {hint && <InfoTip term={hint} className="translate-y-px" />}
          </h2>
          {action && <div className="shrink-0 text-sm">{action}</div>}
        </div>
        {description && <p className="mt-1 max-w-[68ch] text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}
