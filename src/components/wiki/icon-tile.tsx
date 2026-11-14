import { cn } from "@/lib/utils";
import { SectionIcon } from "./section-icon";

const SIZES = {
  sm: { box: "size-9 rounded-md", icon: "size-4" },
  md: { box: "size-11 rounded-lg", icon: "size-5" },
  lg: { box: "size-13 rounded-xl", icon: "size-6" },
} as const;

/**
 * Ícone de seção em uma moldura. O fundo tem um brilho leve da cor de destaque no canto,
 * para o ícone não parecer solto. Usado nos títulos de página e no índice da wiki.
 */
export function IconTile({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-border bg-card text-primary shadow-[var(--shadow-card)]",
        "before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_30%_20%,var(--glow),transparent_70%)]",
        SIZES[size].box,
        className,
      )}
    >
      <SectionIcon name={name} className={cn("relative", SIZES[size].icon)} />
    </span>
  );
}
