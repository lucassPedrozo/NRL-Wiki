import Link from "next/link";
import { OFFICIAL_SITE } from "@/lib/site";

/** Rodapé da área de conteúdo: aviso de wiki não oficial e créditos das imagens. */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border py-6 text-xs text-muted-foreground">
      <div className="flex flex-col gap-3 @3xl/main:flex-row @3xl/main:items-start @3xl/main:justify-between">
        <p className="max-w-[72ch]">
          Wiki não oficial, mantida pela comunidade e sem vínculo com os desenvolvedores de Ninja Return
          Legends. Logo e imagens do jogo pertencem aos seus respectivos detentores e foram obtidas no site
          oficial, apenas para identificar o jogo.
        </p>
        <ul className="flex shrink-0 gap-4">
          <li>
            <Link href="/a-confirmar/" className="hover:text-foreground">
              A confirmar
            </Link>
          </li>
          <li>
            <a href={OFFICIAL_SITE} rel="noopener noreferrer" className="hover:text-foreground">
              Site oficial
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
