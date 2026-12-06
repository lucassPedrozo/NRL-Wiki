import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxRow } from "@/components/wiki/infobox";
import { GeneralSourcesLink } from "@/components/wiki/item-sources";
import { Pending } from "@/components/wiki/pending";
import { Section } from "@/components/wiki/section";
import { WikiImage } from "@/components/wiki/wiki-image";
import { formatNumber, ITEM_CATEGORY_LABELS } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getItemBySlug, getItemUses, getItems } from "@/lib/repository";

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
    description: [item.summary || item.description, item.usedFor].filter(Boolean).join(" "),
    path: `/itens/${item.slug}/`,
  });
}

export default async function ItemPage({ params }: Props) {
  const item = await getItemBySlug((await params).slug);
  if (!item) notFound();
  const uses = await getItemUses(item);

  return (
    <>
      <Topbar items={[{ title: "Itens", href: "/itens/" }, { title: item.name }]} />
      <EntryLayout
        header={
          <PageHeader
            title={item.name}
            kind="Item"
            lede={item.summary || undefined}
            updatedAt={item.updatedAt}
          />
        }
        title={item.name}
        media={<WikiImage image={item.image} name={item.name} ratio="1/1" priority />}
        facts={
          <>
            <InfoboxRow label="Categoria">{ITEM_CATEGORY_LABELS[item.category]}</InfoboxRow>
            <InfoboxRow label="Obtenção">{item.source ?? <GeneralSourcesLink />}</InfoboxRow>
            <InfoboxRow label="Taxa">{item.dropRate ?? <Pending />}</InfoboxRow>
            {item.silverValue !== undefined && (
              <InfoboxRow label="Valor em prata">{formatNumber(item.silverValue)}</InfoboxRow>
            )}
            {item.synthesis && (
              <InfoboxRow label="Síntese">
                {formatNumber(item.synthesis.amount)} unidades e {formatNumber(item.synthesis.silver)} de
                prata
              </InfoboxRow>
            )}
          </>
        }
      >
        <Section title="Descrição">
          {item.description ? (
            <p className="max-w-[68ch]">{item.description}</p>
          ) : (
            <p className="text-muted-foreground">
              O catálogo não traz descrição para este item. <Pending />
            </p>
          )}
        </Section>
        <Section title="Uso">
          {item.usedFor && <p className="mb-3 max-w-[68ch]">{item.usedFor}</p>}
          {uses.length > 0 ? (
            <ul className="divide-y divide-border border-y border-border">
              {uses.map((use) => (
                <li
                  key={use.href}
                  className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
                >
                  <Link href={use.href} className="font-medium hover:text-primary hover:underline">
                    {use.label}
                  </Link>
                  {use.detail && (
                    <span className="text-sm text-muted-foreground tabular-nums">{use.detail}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            !item.usedFor && (
              <p className="text-muted-foreground">
                Os dados extraídos não ligam este item a nenhum uso. <Pending />
              </p>
            )
          )}
        </Section>
        {(item.silverValue !== undefined || item.synthesis) && (
          <p className="mt-10 max-w-[68ch] text-sm text-muted-foreground">
            “Valor em prata” e “Síntese” são campos do catálogo do jogo; o significado exato deles está{" "}
            <Link href="/a-confirmar/" className="text-primary hover:underline">
              a confirmar
            </Link>
            .
          </p>
        )}
      </EntryLayout>
    </>
  );
}
