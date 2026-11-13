import { FlaskConical } from "lucide-react";

/** Selo discreto exibido em verbetes com valores placeholder (`mock: true`). */
export function MockBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 text-xs text-muted-foreground"
      title="Os números desta página são placeholders e ainda não foram verificados no jogo."
    >
      <FlaskConical className="size-3.5" aria-hidden />
      Valores provisórios
    </span>
  );
}
