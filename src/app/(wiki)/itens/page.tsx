import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { GeneralSourcesLink, ITEM_SOURCES_ANCHOR, ItemSources } from "@/components/wiki/item-sources";
import { Section } from "@/components/wiki/section";
import { ITEM_CATEGORY_LABELS } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getItems } from "@/lib/repository";
import type { ItemCategory } from "@/types/wiki";

export const metadata = pageMetadata({
  title: "Itens",
  description: "Materiais, moedas e consumíveis de Ninja Return Legends: para que servem e como obter.",
  path: "/itens/",
});

const CATEGORY_STYLES: Record<ItemCategory, string> = {
  material: "border-r3/50 text-r3",
  moeda: "border-r6/50 text-r6",
  consumivel: "border-stat-hp/50 text-stat-hp",
};

export default async function ItemsPage() {
  const items = await getItems();
  return (
    <>
      <Topbar items={[{ title: "Itens" }]} />
      <PageHeader
        title="Itens"
        icon="itens"
        kind="Catálogo"
        lede="Materiais, moedas e consumíveis usados para evoluir cartas e avançar no jogo. Cada item mostra para que serve e onde conseguir."
      />
      <Section
        title="Como conseguir itens e moedas"
        id={ITEM_SOURCES_ANCHOR}
        description="As fontes gerais de itens e moedas do jogo."
      >
        <ItemSources />
      </Section>
      <Section title="Itens catalogados" id="itens">
        <ul className="stagger grid gap-3 @3xl/main:grid-cols-2">
          {items.map((item, index) => (
            <li key={item.slug} style={{ "--i": index } as CSSProperties}>
              <article className="lift group relative flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-sans text-base font-semibold">
                    <Link
                      href={`/itens/${item.slug}/`}
                      className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-xl"
                    >
                      {item.name}
                    </Link>
                  </h2>
                  <span
                    className={`inline-flex h-5 shrink-0 items-center rounded-full border px-2 text-xs font-medium ${CATEGORY_STYLES[item.category]}`}
                  >
                    {ITEM_CATEGORY_LABELS[item.category]}
                  </span>
                </div>
                <dl className="grid gap-x-4 gap-y-1.5 text-sm @xl/main:grid-cols-[6.5rem_minmax(0,1fr)]">
                  <dt className="text-muted-foreground">Para que serve</dt>
                  <dd>{item.usedFor}</dd>
                  <dt className="text-muted-foreground">Onde obter</dt>
                  {/* O selo "a confirmar" é um link próprio, acima do link do cartão. */}
                  <dd className="relative z-10 justify-self-start">
                    {item.source ?? <GeneralSourcesLink />}
                  </dd>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
