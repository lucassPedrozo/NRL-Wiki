import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { IconTile } from "@/components/wiki/icon-tile";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getGuides } from "@/lib/repository";
import type { GuideCategory } from "@/types/wiki";

export const metadata = pageMetadata({
  title: "Guias",
  description: "Guias de Ninja Return Legends: melhoria de cartas, formação e combate, eventos e códigos.",
  path: "/guias/",
});

const CATEGORY_LABELS: Record<GuideCategory, string> = {
  progressao: "Progressão",
  combate: "Combate",
  eventos: "Eventos",
};

export default async function GuidesPage() {
  const guides = await getGuides();
  return (
    <>
      <Topbar items={[{ title: "Guias" }]} />
      <PageHeader
        title="Guias"
        icon="guias"
        lede="Explicações das regras do jogo, passo a passo. Cada guia separa com clareza o que já está confirmado do que ainda depende de verificação."
      />
      <ol className="stagger grid gap-3 @3xl/main:grid-cols-2">
        {guides.map((guide, index) => (
          <li key={guide.slug} style={{ "--i": index } as CSSProperties}>
            <Link
              href={`/guias/${guide.slug}/`}
              className="lift group flex h-full gap-4 rounded-xl border border-border bg-card p-5"
            >
              <IconTile name={guide.slug} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="eyebrow">{CATEGORY_LABELS[guide.category]}</span>
                <span className="mt-1 font-display text-lg font-semibold transition-colors group-hover:text-primary">
                  {guide.title}
                </span>
                <span className="mt-1 flex-1 text-muted-foreground">{guide.summary}</span>
                <span className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    Revisado em <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Ler guia
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
