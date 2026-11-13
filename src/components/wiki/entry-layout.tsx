import type { ReactNode } from "react";
import { Infobox } from "./infobox";

interface EntryLayoutProps {
  header: ReactNode;
  /** Título da ficha lateral. */
  title: string;
  /** Linhas da ficha (InfoboxRow, InfoboxHeading...). */
  facts: ReactNode;
  media?: ReactNode;
  children: ReactNode;
}

/**
 * Verbete com ficha. A ficha é renderizada uma única vez: em espaços estreitos ela vem logo
 * abaixo do título; quando a área de conteúdo (não a janela) passa de 56rem, vai para a direita
 * e fica fixa durante a rolagem.
 */
export function EntryLayout({ header, title, facts, media, children }: EntryLayoutProps) {
  return (
    <div className="grid gap-x-10 @4xl/main:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0">{header}</div>
      <Infobox
        title={title}
        media={media}
        className="mb-10 self-start @4xl/main:sticky @4xl/main:top-20 @4xl/main:col-start-2 @4xl/main:row-span-2 @4xl/main:row-start-1 @4xl/main:mb-0"
      >
        {facts}
      </Infobox>
      <div className="min-w-0 @4xl/main:col-start-1">{children}</div>
    </div>
  );
}
