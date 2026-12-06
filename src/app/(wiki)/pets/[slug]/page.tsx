import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxHeading, InfoboxRow } from "@/components/wiki/infobox";
import { Pending } from "@/components/wiki/pending";
import { RarityStars } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { WikiImage } from "@/components/wiki/wiki-image";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getPetBySlug, getPets } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const pets = await getPets();
  return pets.map((pet) => ({ slug: pet.slug }));
}

export async function generateMetadata({ params }: Props) {
  const pet = await getPetBySlug((await params).slug);
  if (!pet) return {};
  return pageMetadata({
    title: `${pet.name} (pet)`,
    description: `${pet.summary} Velocidade de ${formatNumber(pet.speed.min)} a ${formatNumber(pet.speed.max)}.`,
    path: `/pets/${pet.slug}/`,
  });
}

export default async function PetPage({ params }: Props) {
  const pet = await getPetBySlug((await params).slug);
  if (!pet) notFound();

  return (
    <>
      <Topbar items={[{ title: "Pets", href: "/pets/" }, { title: pet.name }]} />
      <EntryLayout
        header={<PageHeader title={pet.name} kind="Pet" lede={pet.summary} updatedAt={pet.updatedAt} />}
        title={pet.name}
        media={<WikiImage image={pet.image} name={pet.name} ratio="1/1" priority />}
        facts={
          <>
            <InfoboxRow label="Raridade">
              <RarityStars stars={pet.stars} />
            </InfoboxRow>
            <InfoboxRow label="Obtenção">{pet.source ?? <Pending />}</InfoboxRow>
            <InfoboxHeading>Velocidade</InfoboxHeading>
            <InfoboxRow label="Mínima">{formatNumber(pet.speed.min)}</InfoboxRow>
            <InfoboxRow label="Máxima">{formatNumber(pet.speed.max)}</InfoboxRow>
            <InfoboxRow label="Bônus inicial">{formatNumber(pet.speed.initialBonus)}</InfoboxRow>
          </>
        }
      >
        <Section title="Descrição">
          <p className="max-w-[68ch]">{pet.description || <Pending />}</p>
        </Section>
        <Section title="Promoção">
          <p className="max-w-[68ch]">
            A promoção é igual para todos os pets. Veja a{" "}
            <Link href="/pets/#promocao" className="text-primary hover:underline">
              tabela de promoção
            </Link>
            .
          </p>
        </Section>
      </EntryLayout>
    </>
  );
}
