import { createElement } from "react";
import { iconFor } from "@/lib/icons";

/**
 * Renderiza o ícone de uma seção pela chave (ver lib/icons.ts). Os ícones são componentes
 * estáticos do lucide; createElement evita declarar um componente dentro do render.
 */
export function SectionIcon({ name, className }: { name: string; className?: string }) {
  return createElement(iconFor(name), { className, "aria-hidden": true });
}
