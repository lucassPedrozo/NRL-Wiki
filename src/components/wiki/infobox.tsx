import type { ReactNode } from "react";
import type { GlossaryKey } from "@/lib/glossary";
import { cn } from "@/lib/utils";
import { InfoTip } from "./info-tip";

/** Ficha do verbete, no estilo das infoboxes de enciclopédia. */
export function Infobox({
  title,
  media,
  children,
  className,
}: {
  title: string;
  media?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      aria-label={`Ficha: ${title}`}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card text-sm shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <p className="border-b border-border px-4 py-3 font-display text-md font-semibold">{title}</p>
      {media && <div className="border-b border-border p-4">{media}</div>}
      <div className="divide-y divide-border">{children}</div>
    </aside>
  );
}

export function InfoboxRow({
  label,
  hint,
  children,
}: {
  label: string;
  /** Termo do glossário explicado no botão "?" ao lado do rótulo. */
  hint?: GlossaryKey;
  children: ReactNode;
}) {
  return (
    <dl className="grid grid-cols-[minmax(6.5rem,40%)_minmax(0,1fr)] items-center gap-3 px-4 py-2.5">
      <dt className="flex items-center gap-1 text-muted-foreground">
        {label}
        {hint && <InfoTip term={hint} />}
      </dt>
      <dd className="min-w-0 tabular-nums">{children}</dd>
    </dl>
  );
}

export function InfoboxHeading({ children }: { children: ReactNode }) {
  return <h3 className="eyebrow bg-muted/60 px-4 py-2">{children}</h3>;
}
