import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxHeading, InfoboxRow } from "@/components/wiki/infobox";
import { RarityBadge, RarityStars } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { SetRule } from "@/components/wiki/set-rule";
import { StatRows } from "@/components/wiki/stats";
import { WikiImage } from "@/components/wiki/wiki-image";
import {
  IN_DEVELOPMENT_SLUG,
  InDevelopmentPage,
  inDevelopmentMetadata,
  staticParamsOrPlaceholder,
} from "@/components/wiki/in-development-page";
import { pageMetadata } from "@/lib/metadata";
import {
  getCardsUsingEquipment,
  getEquipment,
  getEquipmentBySlug,
  getEquipmentBySlugs,
  getEquipmentSetBySlug,
} from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const equipment = await getEquipment();
  return staticParamsOrPlaceholder(equipment.map((piece) => piece.slug));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG) return inDevelopmentMetadata;
  const piece = await getEquipmentBySlug(slug);
  if (!piece) return {};
  return pageMetadata({
    title: `${piece.name} (${piece.stars}★)`,
    description: `${piece.summary} Slot ${piece.slot}, bônus de status e cartas que usam este equipamento.`,
    path: `/equipamentos/${piece.slug}/`,
  });
}

export default async function EquipmentDetailPage({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG) {
    return <InDevelopmentPage section="Equipamentos" href="/equipamentos/" kind="Equipamento" />;
  }
  const piece = await getEquipmentBySlug(slug);
  if (!piece) notFound();

  const [set, users] = await Promise.all([
    piece.setSlug ? getEquipmentSetBySlug(piece.setSlug) : undefined,
    getCardsUsingEquipment(piece.slug),
  ]);
  const setPieces = set ? await getEquipmentBySlugs(set.pieces) : [];

  return (
    <>
      <Topbar items={[{ title: "Equipamentos", href: "/equipamentos/" }, { title: piece.name }]} />
      <EntryLayout
        header={
          <PageHeader
            title={piece.name}
            kind="Equipamento"
            lede={piece.summary}
            updatedAt={piece.updatedAt}
          />
        }
        title={piece.name}
        media={<WikiImage image={piece.image} name={piece.name} ratio="1/1" priority />}
        facts={
          <>
            <InfoboxRow label="Raridade">
              <RarityStars stars={piece.stars} />
            </InfoboxRow>
            <InfoboxRow label="Slot">{piece.slot}</InfoboxRow>
            <InfoboxRow label="Set">
              {set ? (
                <Link href={`/equipamentos/sets/${set.slug}/`} className="text-primary hover:underline">
                  {set.name}
                </Link>
              ) : (
                <span className="text-muted-foreground">Nenhum</span>
              )}
            </InfoboxRow>
            <InfoboxHeading>Bônus de status</InfoboxHeading>
            <StatRows stats={piece.statBonus} prefix="+" />
          </>
        }
      >
        {set && (
          <Section title="Set">
            <p className="mb-3">
              Esta peça faz parte do{" "}
              <Link href={`/equipamentos/sets/${set.slug}/`} className="text-primary hover:underline">
                {set.name}
              </Link>
              , formado por {setPieces.length} peças:
            </p>
            <ul className="mb-6 divide-y divide-border border-y border-border">
              {setPieces.map((other) => (
                <li key={other.slug} className="flex items-center gap-3 py-2">
                  <span className="w-14 text-sm text-muted-foreground tabular-nums">Slot {other.slot}</span>
                  {other.slug === piece.slug ? (
                    <span className="font-medium">{other.name}</span>
                  ) : (
                    <Link
                      href={`/equipamentos/${other.slug}/`}
                      className="hover:text-primary hover:underline"
                    >
                      {other.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <SetRule />
          </Section>
        )}

        <Section title="Cartas que recomendam">
          {users.length === 0 ? (
            <p className="text-muted-foreground">Nenhuma carta catalogada recomenda este equipamento.</p>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {users.map((card) => (
                <li key={card.slug} className="flex items-center gap-3 py-2">
                  <RarityBadge stars={card.stars} />
                  <Link href={`/cartas/${card.slug}/`} className="hover:text-primary hover:underline">
                    {card.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </EntryLayout>
    </>
  );
}
