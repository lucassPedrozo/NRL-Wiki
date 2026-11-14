import type { ReactNode } from "react";

/**
 * Remontado a cada navegação: dá ao conteúdo uma entrada curta (ver .page-enter em globals.css).
 * `display: contents` mantém a barra superior e o conteúdo como filhos diretos do layout.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter contents">{children}</div>;
}
