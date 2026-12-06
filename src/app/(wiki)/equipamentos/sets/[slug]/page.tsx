import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxRow } from "@/components/wiki/infobox";
import { RarityStars } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { SetRule } from "@/components/wiki/set-rule";
import { EQUIPMENT_TYPE_LABELS, formatStatBonus } from "@/lib/format";
import {
  IN_DEVELOPMENT_SLUG,
  InDevelopmentPage,
  inDevelopmentMetadata,
  staticParamsOrPlaceholder,
} from "@/components/wiki/in-development-page";
import { pageMetadata } from "@/lib/metadata";
import { getEquipmentBySlugs, getEquipmentSetBySlug, getEquipmentSets } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const sets = await getEquipmentSets();
  return staticParamsOrPlaceholder(sets.map((set) => set.slug));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG) return inDevelopmentMetadata;
  const set = await getEquipmentSetBySlug(slug);
  if (!set) return {};
  return pageMetadata({
    title: set.name,
    description: `${set.summary} Peças, status e como o set libera o adicional do conjunto da carta.`,
    path: `/equipamentos/sets/${set.slug}/`,
  });
}

export default async function SetPage({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG) {
    return (
      <InDevelopmentPage section="Sets de equipamento" href="/equipamentos/sets/" kind="Set de equipamento" />
    );
  }
  const set = await getEquipmentSetBySlug(slug);
  if (!set) notFound();
  const pieces = await getEquipmentBySlugs(set.pieces);

  return (
    <>
      <Topbar
        items={[
          { title: "Equipamentos", href: "/equipamentos/" },
          { title: "Sets", href: "/equipamentos/sets/" },
          { title: set.name },
        ]}
      />
      <EntryLayout
        header={
          <PageHeader
            title={set.name}
            kind="Set de equipamento"
            lede={set.summary}
            updatedAt={set.updatedAt}
          />
        }
        title={set.name}
        facts={
          <>
            <InfoboxRow label="Raridade">
              <RarityStars stars={set.stars} />
            </InfoboxRow>
            <InfoboxRow label="Peças">{pieces.length}</InfoboxRow>
            <InfoboxRow label="Bônus de set">Adicional do conjunto da carta</InfoboxRow>
          </>
        }
      >
        <Section title="Peças">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Tipo</TableHead>
                <TableHead>Peça</TableHead>
                <TableHead>Bônus da peça</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pieces.map((piece) => (
                <TableRow key={piece.slug}>
                  <TableCell>{EQUIPMENT_TYPE_LABELS[piece.type]}</TableCell>
                  <TableCell>
                    <Link
                      href={`/equipamentos/${piece.slug}/`}
                      className="font-medium whitespace-nowrap hover:text-primary hover:underline"
                    >
                      {piece.name}
                    </Link>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatStatBonus(piece.statBonus)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>

        <Section title="Bônus de set">
          <SetRule />
        </Section>
      </EntryLayout>
    </>
  );
}
