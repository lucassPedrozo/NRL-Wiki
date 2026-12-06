import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/wiki";

interface WikiImageProps {
  image?: ImageAsset;
  /** Nome usado no placeholder e como alt de reserva. */
  name: string;
  /** Proporção da moldura. Cartas usam 3/4; ícones, 1/1. */
  ratio?: "3/4" | "4/5" | "1/1";
  priority?: boolean;
  className?: string;
}

/**
 * Imagem de verbete. Recebe assets já otimizados e dimensionados (width/height reais,
 * para evitar salto de layout). Sem asset, mostra um placeholder neutro com as iniciais.
 */
export function WikiImage({ image, name, ratio = "3/4", priority = false, className }: WikiImageProps) {
  const frame = cn(
    "relative overflow-hidden rounded-sm border border-border bg-muted",
    ratio === "3/4" ? "aspect-[3/4]" : ratio === "4/5" ? "aspect-[4/5]" : "aspect-square",
    className,
  );

  if (image) {
    return (
      <div className={frame}>
        {/* Export estático: imagens já chegam otimizadas, sem o otimizador do Next. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={cn("size-full", image.fit === "contain" ? "object-contain p-2" : "object-cover")}
        />
      </div>
    );
  }

  const initials = name
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <div
      className={cn(frame, "flex items-center justify-center")}
      role="img"
      aria-label={`${name} (imagem pendente)`}
    >
      <span className="font-display text-3xl font-medium text-border-strong" aria-hidden>
        {initials}
      </span>
      <span className="absolute bottom-2 left-2 text-[0.6875rem] text-muted-foreground" aria-hidden>
        Imagem pendente
      </span>
    </div>
  );
}
