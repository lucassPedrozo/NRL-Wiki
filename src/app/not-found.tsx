import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { Kbd } from "@/components/ui/kbd";
import { SectionIcon } from "@/components/wiki/section-icon";

export const metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

const LINKS = [
  { title: "Cartas", href: "/cartas/", icon: "cartas" },
  { title: "Equipamentos", href: "/equipamentos/", icon: "equipamentos" },
  { title: "Bijuus", href: "/bijuus/", icon: "bijuus" },
  { title: "Guias", href: "/guias/", icon: "guias" },
  { title: "Glossário", href: "/glossario/", icon: "glossario" },
  { title: "A confirmar", href: "/a-confirmar/", icon: "a-confirmar" },
];

export default function NotFound() {
  return (
    <>
      <Topbar items={[{ title: "Página não encontrada" }]} />
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="font-display text-7xl font-bold text-primary/80">404</p>
        <h1 className="mt-4 text-2xl @3xl/main:text-3xl">Esta página não existe</h1>
        <p className="mt-3 text-md text-muted-foreground">
          O nome pode ter mudado ou o verbete ainda não foi criado. Use a busca{" "}
          <span className="whitespace-nowrap">
            (<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>)
          </span>{" "}
          ou escolha uma seção abaixo.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-2 text-left sm:grid-cols-3">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="lift flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-3 text-sm font-medium"
              >
                <SectionIcon name={link.icon} className="size-4 text-primary" />
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Voltar para o início
        </Link>
      </div>
    </>
  );
}
