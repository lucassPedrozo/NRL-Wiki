import { cn } from "@/lib/utils";
import { SectionIcon } from "./section-icon";

const SIZES = {
  sm: { box: "size-9 rounded-md", icon: "size-4" },
  md: { box: "size-11 rounded-lg", icon: "size-5" },
} as const;

/** Ícone de seção em uma moldura quadrada. Usado no título das páginas e no índice da wiki. */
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
        "flex shrink-0 items-center justify-center border border-border bg-card text-primary",
        SIZES[size].box,
        className,
      )}
    >
      <SectionIcon name={name} className={SIZES[size].icon} />
    </span>
  );
}
