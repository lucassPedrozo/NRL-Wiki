import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  info: { icon: Info, box: "border-border bg-card", accent: "text-primary", bar: "bg-primary" },
  tip: { icon: Lightbulb, box: "border-border bg-card", accent: "text-stat-hp", bar: "bg-stat-hp" },
  warning: { icon: TriangleAlert, box: "border-border bg-card", accent: "text-r5", bar: "bg-r5" },
} as const;

/** Caixa de destaque para regras, dicas e avisos. */
export function Callout({
  title,
  children,
  tone = "info",
  className,
}: {
  title: string;
  children: ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  const { icon: Icon, box, accent, bar } = TONES[tone];
  return (
    <div
      role="note"
      className={cn(
        "relative flex gap-3 overflow-hidden rounded-lg border py-3.5 pr-4 pl-5 text-sm shadow-[var(--shadow-card)]",
        box,
        className,
      )}
    >
      <span aria-hidden className={cn("absolute inset-y-0 left-0 w-0.75", bar)} />
      <Icon className={cn("mt-0.5 size-4 shrink-0", accent)} aria-hidden />
      <div className="min-w-0 space-y-1">
        <p className="font-semibold">{title}</p>
        <div className="max-w-[68ch] leading-relaxed text-muted-foreground [&_a]:text-primary">
          {children}
        </div>
      </div>
    </div>
  );
}
