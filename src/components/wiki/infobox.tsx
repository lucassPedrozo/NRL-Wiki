import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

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
      className={cn("overflow-hidden rounded-lg border border-border bg-card text-sm", className)}
    >
      <p className="border-b border-border px-4 py-3 text-md font-semibold">{title}</p>
      {media && <div className="border-b border-border p-4">{media}</div>}
      <div className="divide-y divide-border">{children}</div>
    </aside>
  );
}

export function InfoboxRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <dl className="grid grid-cols-[minmax(6.5rem,40%)_minmax(0,1fr)] items-center gap-3 px-4 py-2.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 tabular-nums">{children}</dd>
    </dl>
  );
}

export function InfoboxHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="bg-muted px-4 py-2 text-xs font-semibold tracking-normal text-muted-foreground">
      {children}
    </h3>
  );
}
