import { FlaskConical } from "lucide-react";
import { InfoTip } from "./info-tip";

/** Selo exibido em verbetes com valores de exemplo (`mock: true`), com a explicação ao lado. */
export function MockBadge() {
  return (
    <span className="inline-flex items-center gap-0.5">
      <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-dashed border-border-strong px-2.5 text-xs text-muted-foreground">
        <FlaskConical className="size-3.5" aria-hidden />
        Valores provisórios
      </span>
      <InfoTip term="provisorio" />
    </span>
  );
}
