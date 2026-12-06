import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { ITEM_SOURCES_ANCHOR, ItemSources } from "@/components/wiki/item-sources";
import { ItemsTable, type ItemRow } from "@/components/wiki/items-table";
import { Section } from "@/components/wiki/section";
import { pageMetadata } from "@/lib/metadata";
import { getItems } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Itens",
  description:
    "Materiais, moedas, consumíveis e fragmentos de Ninja Return Legends: descrição do jogo, para que servem e onde obter.",
  path: "/itens/",
});

export default async function ItemsPage() {
  const items = await getItems();
  const rows: ItemRow[] = items.map(({ slug, name, summary, category, source, image }) => ({
    slug,
    name,
    summary,
    category,
    source,
    image: image?.src,
  }));
  return (
    <>
      <Topbar items={[{ title: "Itens" }]} />
      <PageHeader
        title="Itens"
        icon="itens"
        kind="Catálogo"
        lede="Materiais, moedas, consumíveis e fragmentos do catálogo do jogo. Cada item mostra a descrição do jogo, para que serve e onde conseguir. As runas ficam na seção Runas, e os fragmentos de cada carta, na ficha dela."
      />
      <Section title="Todos os itens" id="itens">
        <ItemsTable data={rows} />
      </Section>
      <Section
        title="Como conseguir itens e moedas"
        id={ITEM_SOURCES_ANCHOR}
        description="As fontes gerais de itens e moedas do jogo."
      >
        <ItemSources />
      </Section>
    </>
  );
}
