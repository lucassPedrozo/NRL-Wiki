import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { InDevelopment } from "./in-development";

/**
 * Com `output: "export"`, uma rota dinâmica precisa gerar ao menos uma página. Enquanto uma
 * seção não tem dados mapeados, a rota gera só esta página de aviso, fora do sitemap e dos
 * buscadores. Quando os dados chegarem, ela some sozinha.
 */
export const IN_DEVELOPMENT_SLUG = "em-desenvolvimento";

export function staticParamsOrPlaceholder(slugs: string[]) {
  return (slugs.length > 0 ? slugs : [IN_DEVELOPMENT_SLUG]).map((slug) => ({ slug }));
}

export const inDevelopmentMetadata: Metadata = {
  title: "Em desenvolvimento",
  robots: { index: false, follow: true },
};

export function InDevelopmentPage({ section, href, kind }: { section: string; href: string; kind: string }) {
  return (
    <>
      <Topbar items={[{ title: section, href }, { title: "Em desenvolvimento" }]} />
      <PageHeader title="Em desenvolvimento" kind={kind} />
      <InDevelopment />
    </>
  );
}
