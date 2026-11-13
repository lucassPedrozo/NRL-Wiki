"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "fixed inset-0 z-50 bg-black/55 transition-opacity duration-180 data-[state=closed]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

/** Painel centralizado (busca) ou lateral (navegação no mobile). */
export function DialogContent({
  className,
  children,
  side = "center",
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { side?: "center" | "left" }) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-50 border-border bg-background text-foreground shadow-[var(--shadow-popover)] outline-none",
          side === "center" &&
            "top-[12vh] left-1/2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded border",
          side === "left" && "inset-y-0 left-0 flex w-[min(20rem,86vw)] flex-col border-r",
          className,
        )}
        {...props}
      >
        {children}
        {side === "left" && (
          <DialogPrimitive.Close
            className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Fechar menu"
          >
            <X className="size-4" aria-hidden />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
