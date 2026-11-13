import { cn } from "@/lib/utils";

/**
 * Logo oficial do jogo, extraída de nrlegend.com e recortada sem as margens transparentes.
 * Os arquivos já vêm no tamanho de exibição em 2x (public/img/oficial).
 */
const SIZES = {
  header: { src: "/img/oficial/logo-64.webp", width: 107, height: 64, className: "h-8 w-auto" },
  large: { src: "/img/oficial/logo-192.webp", width: 321, height: 192, className: "h-24 w-auto" },
} as const;

export function OfficialLogo({ size, className }: { size: keyof typeof SIZES; className?: string }) {
  const { src, width, height, className: sizeClass } = SIZES[size];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={width}
      height={height}
      alt="Ninja Return Legends"
      decoding="async"
      fetchPriority={size === "header" ? "high" : "auto"}
      className={cn(sizeClass, "shrink-0", className)}
    />
  );
}
