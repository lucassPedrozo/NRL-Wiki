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
  const diverging = rune.values.filter(
    (value, index) => value !== null && rune.catalogValues && value !== rune.catalogValues[index],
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
            updatedAt={rune.updatedAt}
          />
        }
        title={rune.name}
        facts={
          <>
            <InfoboxRow label="No jogo">{rune.attribute}</InfoboxRow>
            <InfoboxRow label="Nível 1">{formatNumber(rune.values[0] ?? 0)}</InfoboxRow>
            <InfoboxRow label="Nível máximo">{rules.maxLevel}</InfoboxRow>
            <InfoboxRow label="Vistos no jogo">
              {known} de {rules.maxLevel}
            </InfoboxRow>
            {rune.catalogValues && (
              <InfoboxRow label="Divergem do catálogo" hint="catalogo">
                {diverging} de {known}
              </InfoboxRow>
            )}
            <InfoboxRow label="Preço (nv. 1)">{rules.baseGoldCost} de ouro</InfoboxRow>
            <InfoboxRow label="Obtenção">{rune.source ?? <Pending />}</InfoboxRow>
          </>
        }
      >
        <Section title="Valor por nível">
          {rune.description && <p className="mb-5 max-w-[68ch]">Texto do jogo: “{rune.description}”</p>}
          <RuneValueTable rune={rune} />
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            “No jogo” são os valores vistos nas capturas; “Catálogo” são os do catálogo extraído do jogo. “×”
            mostra quantas vezes o valor cresceu sobre o nível anterior (com o valor do jogo, ou o do catálogo
            onde o jogo ainda não foi visto).
          </p>
          {diverging > 0 && (
            <div className="mt-4">
              <Callout title="Jogo e catálogo divergem">
                <p>
                  Em {diverging} {diverging === 1 ? "nível" : "níveis"}, o valor do catálogo é diferente do
                  visto no jogo. A wiki mostra os dois até a diferença ser explicada.{" "}
                  <Link href="/a-confirmar/#conflitos" className="text-primary hover:underline">
                    Ver conflitos
                  </Link>
                  .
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
