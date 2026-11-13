import Link from "next/link";
import { cn } from "@/lib/utils";

/** Marca um dado ainda não confirmado. Leva à página de lacunas. */
export function Pending({ className, label = "a confirmar" }: { className?: string; label?: string }) {
  return (
    <Link
      href="/a-confirmar/"
      title="Informação ainda não confirmada no jogo"
      className={cn(
        "inline-flex h-5 items-center rounded-sm border border-dashed border-primary px-1.5 align-[0.1em] text-xs leading-none font-medium text-primary no-underline transition-colors hover:bg-primary-soft",
        className,
      )}
    >
      {label}
    </Link>
  );
}
