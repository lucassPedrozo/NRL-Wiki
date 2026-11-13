import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxRow } from "@/components/wiki/infobox";
import { Pending } from "@/components/wiki/pending";
import { Section } from "@/components/wiki/section";
import { WikiImage } from "@/components/wiki/wiki-image";
import { ITEM_CATEGORY_LABELS } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getItemBySlug, getItems } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const items = await getItems();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = await getItemBySlug((await params).slug);
  if (!item) return {};
  return pageMetadata({
    title: item.name,
    description: `${item.summary} ${item.usedFor}`,
    path: `/itens/${item.slug}/`,
  });
}

export default async function ItemPage({ params }: Props) {
  const item = await getItemBySlug((await params).slug);
  if (!item) notFound();

  return (
    <>
      <Topbar items={[{ title: "Itens", href: "/itens/" }, { title: item.name }]} />
      <EntryLayout
        header={
          <PageHeader
            title={item.name}
            kind="Item"
            lede={item.summary}
            mock={item.mock}
            updatedAt={item.updatedAt}
          />
        }
        title={item.name}
        media={<WikiImage image={item.image} name={item.name} ratio="1/1" priority />}
        facts={
          <>
            <InfoboxRow label="Categoria">{ITEM_CATEGORY_LABELS[item.category]}</InfoboxRow>
            <InfoboxRow label="Obtenção">{item.source ?? <Pending />}</InfoboxRow>
            <InfoboxRow label="Taxa">{item.dropRate ?? <Pending />}</InfoboxRow>
          </>
        }
      >
        <Section title="Descrição">
          <p className="max-w-[68ch]">{item.description}</p>
        </Section>
        <Section title="Uso">
          <p className="max-w-[68ch]">{item.usedFor}</p>
        </Section>
      </EntryLayout>
    </>
  );
}
