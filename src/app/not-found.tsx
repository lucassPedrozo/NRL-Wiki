import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { Kbd } from "@/components/ui/kbd";

export const metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

const LINKS = [
  { title: "Cartas", href: "/cartas/" },
  { title: "Equipamentos", href: "/equipamentos/" },
  { title: "Bijuus", href: "/bijuus/" },
  { title: "Guias", href: "/guias/" },
  { title: "A confirmar", href: "/a-confirmar/" },
];

export default function NotFound() {
  return (
    <>
      <Topbar items={[{ title: "Página não encontrada" }]} />
      <div className="max-w-[60ch]">
        <h1 className="text-2xl @3xl/main:text-3xl">Página não encontrada</h1>
        <p className="mt-4 text-md text-muted-foreground">
          O endereço não corresponde a nenhum verbete. O nome pode ter mudado ou o verbete ainda não foi
          criado. Use a busca (<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>) ou siga para uma das seções abaixo.
        </p>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block py-2.5 hover:text-primary">
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-6 inline-block text-primary hover:underline">
          Voltar para o início
        </Link>
      </div>
    </>
  );
}
