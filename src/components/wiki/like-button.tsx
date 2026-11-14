"use client";

import { Heart } from "lucide-react";
import { formatNumber } from "@/lib/format";
import { toggleLike, useLikes } from "@/lib/likes";
import { cn } from "@/lib/utils";

/**
 * Botão de curtir da página da carta. Ocupa sempre o mesmo espaço: enquanto as curtidas
 * carregam, ou se a API estiver fora do ar, ele aparece acinzentado no lugar.
 */
export function LikeButton({ slug, name }: { slug: string; name: string }) {
  const { status, counts, liked, pending, error } = useLikes();
  const ready = status === "ready";
  const isLiked = liked.has(slug);
  const count = counts[slug] ?? 0;

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        aria-pressed={ready ? isLiked : undefined}
        aria-label={isLiked ? `Remover curtida de ${name}` : `Curtir ${name}`}
        title={status === "unavailable" ? "Curtidas indisponíveis no momento" : undefined}
        disabled={!ready || pending.has(slug)}
        onClick={() => void toggleLike(slug)}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50",
          isLiked
            ? "border-primary/40 bg-primary-soft text-primary"
            : "border-border bg-card text-foreground hover:border-border-strong",
        )}
      >
        <Heart
          aria-hidden
          className={cn("size-4 transition-transform duration-200", isLiked && "scale-110 fill-current")}
        />
        {isLiked ? "Curtida" : "Curtir"}
        <span className="min-w-[2ch] text-left text-muted-foreground tabular-nums" aria-live="polite">
          {ready ? formatNumber(count) : "–"}
        </span>
      </button>
      {error && (
        <span role="status" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}
