import Link from "next/link";
import { OfficialLogo } from "@/components/wiki/official-logo";
import { OFFICIAL_SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Catálogo",
    links: [
      { title: "Cartas", href: "/cartas/" },
      { title: "Equipamentos", href: "/equipamentos/" },
      { title: "Bijuus", href: "/bijuus/" },
      { title: "Runas", href: "/runas/" },
      { title: "Itens", href: "/itens/" },
      { title: "Pets", href: "/pets/" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { title: "Guias", href: "/guias/" },
      { title: "Glossário", href: "/glossario/" },
      { title: "Comparar cartas", href: "/cartas/comparar/" },
      { title: "O que falta confirmar", href: "/a-confirmar/" },
    ],
  },
];

/** Rodapé da área de conteúdo: atalhos, aviso de wiki não oficial e créditos das imagens. */
export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border py-10 text-sm">
      <div className="grid gap-10 @3xl/main:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
        <div className="max-w-[46ch] space-y-3">
          <div className="flex items-center gap-3">
            <OfficialLogo size="header" />
            <span className="font-display text-md font-semibold">NRL Wiki</span>
          </div>
          <p className="text-muted-foreground">
            Wiki não oficial, feita pela comunidade e sem vínculo com os desenvolvedores de Ninja Return
            Legends. Logo e imagens do jogo pertencem aos seus detentores e foram obtidas no{" "}
            <a
              href={OFFICIAL_SITE}
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border-strong underline-offset-3 hover:decoration-foreground"
            >
              site oficial
            </a>
            , apenas para identificar o jogo.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="eyebrow mb-3">{column.title}</p>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
