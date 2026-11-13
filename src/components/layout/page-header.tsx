import type { ReactNode } from "react";
import { IconTile } from "@/components/wiki/icon-tile";
import { MockBadge } from "@/components/wiki/mock-badge";
import { formatDate } from "@/lib/format";

/** Ícone padrão de cada tipo de verbete. */
const KIND_ICONS: Record<string, string> = {
  Carta: "cartas",
  Equipamento: "equipamentos",
  "Set de equipamento": "sets",
  Bijuu: "bijuus",
  Runa: "runas",
  Item: "itens",
  Guia: "guias",
  "Em construção": "a-confirmar",
};

interface PageHeaderProps {
  title: string;
  /** Tipo do verbete ("Carta", "Guia"...). Define o ícone padrão; o texto fica só para leitores de tela. */
  kind?: string;
  /** Ícone da seção. Sem ele, usa o ícone do `kind`. */
  icon?: string;
  lede?: ReactNode;
  mock?: boolean;
  updatedAt?: string;
  children?: ReactNode;
}

export function PageHeader({ title, kind, icon, lede, mock, updatedAt, children }: PageHeaderProps) {
  const iconKey = icon ?? (kind ? KIND_ICONS[kind] : undefined);

  return (
    <header className="mb-10">
      <div className="flex items-center gap-4">
        {iconKey && <IconTile name={iconKey} />}
        <h1 className="min-w-0 text-2xl @3xl/main:text-3xl">
          {kind && <span className="sr-only">{kind}: </span>}
          {title}
        </h1>
      </div>
      {lede && <p className="mt-4 max-w-[68ch] text-md text-muted-foreground">{lede}</p>}
      {(mock || updatedAt || children) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          {children}
          {mock && <MockBadge />}
          {updatedAt && (
            <span>
              Revisado em <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </span>
          )}
        </div>
      )}
    </header>
  );
}
