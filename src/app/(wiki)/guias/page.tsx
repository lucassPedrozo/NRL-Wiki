import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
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
        lede="Explicações das regras do jogo, com indicação clara do que está confirmado e do que ainda depende de verificação."
      />
      <ol className="divide-y divide-border border-y border-border">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guias/${guide.slug}/`}
              className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_9rem]"
            >
              <span>
                <span className="font-display text-lg font-semibold group-hover:text-primary">
                  {guide.title}
                </span>
                <span className="mt-0.5 block text-muted-foreground">{guide.summary}</span>
              </span>
              <span className="text-sm text-muted-foreground sm:text-right">
                {CATEGORY_LABELS[guide.category]}
                <span className="block tabular-nums">
                  <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
