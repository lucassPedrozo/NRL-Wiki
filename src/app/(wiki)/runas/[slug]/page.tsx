import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Callout } from "@/components/wiki/callout";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxRow } from "@/components/wiki/infobox";
import { Pending } from "@/components/wiki/pending";
import { RuneCostTable, RuneValueTable } from "@/components/wiki/rune-tables";
import { Section } from "@/components/wiki/section";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getRuneBySlug, getRuneCostTable, getRuneRules, getRunes } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const runes = await getRunes();
  return runes.map((rune) => ({ slug: rune.slug }));
}

export async function generateMetadata({ params }: Props) {
  const rune = await getRuneBySlug((await params).slug);
  if (!rune) return {};
  return pageMetadata({
    title: `Runa de ${rune.name}`,
    description: `${rune.summary} Valores por nível e custo em ouro até o nível 10.`,
    path: `/runas/${rune.slug}/`,
  });
}

export default async function RunePage({ params }: Props) {
  const rune = await getRuneBySlug((await params).slug);
  if (!rune) notFound();
  const [rules, costs] = await Promise.all([getRuneRules(), getRuneCostTable()]);
  const known = rune.values.filter((value) => value !== null).length;
  const estimated = rune.values.filter(
    (value, index) => value === null && rune.estimates?.[index] != null,
  ).length;

  return (
    <>
      <Topbar items={[{ title: "Runas", href: "/runas/" }, { title: rune.name }]} />
      <EntryLayout
        header={
          <PageHeader
            title={`Runa de ${rune.name}`}
            kind="Runa"
            lede={rune.summary}
            mock={rune.mock}
            updatedAt={rune.updatedAt}
          />
        }
        title={rune.name}
        facts={
          <>
            <InfoboxRow label="No jogo">{rune.attribute}</InfoboxRow>
            <InfoboxRow label="Nível 1">{formatNumber(rune.values[0] ?? 0)}</InfoboxRow>
            <InfoboxRow label="Nível máximo">{rules.maxLevel}</InfoboxRow>
            <InfoboxRow label="Níveis confirmados">
              {known} de {rules.maxLevel}
            </InfoboxRow>
            {estimated > 0 && <InfoboxRow label="Níveis aproximados">{estimated}</InfoboxRow>}
            <InfoboxRow label="Preço (nv. 1)">{rules.baseGoldCost} de ouro</InfoboxRow>
            <InfoboxRow label="Obtenção">{rune.source ?? <Pending />}</InfoboxRow>
          </>
        }
      >
        <Section title="Valor por nível">
          <RuneValueTable rune={rune} />
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            “×” mostra quantas vezes o valor cresceu sobre o nível anterior.
          </p>
          {rune.estimateNote && (
            <div className="mt-4">
              <Callout title="Valores aproximados">
                <p>
                  Os níveis marcados com “≈” ainda não foram vistos nesta runa no jogo. {rune.estimateNote}
                </p>
              </Callout>
            </div>
          )}
        </Section>

        <Section title="Custo até cada nível">
          <RuneCostTable steps={costs} shapes={rules.shapes} />
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            Igual para todas as runas: {rules.fusionInputs} runas de um nível formam 1 do nível seguinte, e
            cada runa nível 1 custa {rules.baseGoldCost} de ouro. Veja todas em{" "}
            <Link href="/runas/" className="text-primary hover:underline">
              Runas
            </Link>
            .
          </p>
        </Section>
      </EntryLayout>
    </>
  );
}
