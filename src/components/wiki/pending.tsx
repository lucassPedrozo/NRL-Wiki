import { CircleDashed } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Marca um dado ainda não confirmado. Leva à página que explica o que falta verificar. */
export function Pending({ className, label = "a confirmar" }: { className?: string; label?: string }) {
  return (
    <Link
      href="/a-confirmar/"
      title="Ainda não verificado no jogo. Clique para ver o que falta confirmar."
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded-full border border-dashed border-primary/70 px-2 align-[0.1em] text-xs leading-none font-medium text-primary no-underline transition-colors hover:border-primary hover:bg-primary-soft",
        className,
      )}
    >
      <CircleDashed className="size-3" aria-hidden />
      {label}
    </Link>
  );
}
