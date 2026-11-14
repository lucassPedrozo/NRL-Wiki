import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxHeading, InfoboxRow } from "@/components/wiki/infobox";
import { Pending } from "@/components/wiki/pending";
import { Section } from "@/components/wiki/section";
import { JutsuList, StatRows } from "@/components/wiki/stats";
import { WikiImage } from "@/components/wiki/wiki-image";
import {
  IN_DEVELOPMENT_SLUG,
  InDevelopmentPage,
  inDevelopmentMetadata,
  staticParamsOrPlaceholder,
} from "@/components/wiki/in-development-page";
import { pageMetadata } from "@/lib/metadata";
import { getBijuuBySlug, getBijuus } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const bijuus = await getBijuus();
  return staticParamsOrPlaceholder(bijuus.map((bijuu) => bijuu.slug));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG) return inDevelopmentMetadata;
  const bijuu = await getBijuuBySlug(slug);
  if (!bijuu) return {};
  return pageMetadata({
    title: bijuu.name,
    description: `${bijuu.summary} Bônus de equipe e ataque de fúria.`,
    path: `/bijuus/${bijuu.slug}/`,
  });
}

export default async function BijuuPage({ params }: Props) {
  const { slug } = await params;
  if (slug === IN_DEVELOPMENT_SLUG)
    return <InDevelopmentPage section="Bijuus" href="/bijuus/" kind="Bijuu" />;
  const bijuu = await getBijuuBySlug(slug);
  if (!bijuu) notFound();

  return (
    <>
      <Topbar items={[{ title: "Bijuus", href: "/bijuus/" }, { title: bijuu.name }]} />
      <EntryLayout
        header={
          <PageHeader title={bijuu.name} kind="Bijuu" lede={bijuu.summary} updatedAt={bijuu.updatedAt} />
        }
        title={bijuu.name}
        media={<WikiImage image={bijuu.image} name={bijuu.name} ratio="1/1" priority />}
        facts={
          <>
            <InfoboxRow label="Ataque de fúria">{bijuu.furyAttack.name}</InfoboxRow>
            <InfoboxRow label="Medidor de fúria">{bijuu.furyMax ?? <Pending />}</InfoboxRow>
            <InfoboxHeading>Bônus de equipe</InfoboxHeading>
            <StatRows stats={bijuu.teamBonus} prefix="+" />
          </>
        }
      >
        <Section title="Bônus de equipe">
          <p className="max-w-[68ch]">
            No início da batalha, a bijuu concede este bônus a todas as cartas da equipe. Os valores estão na
            ficha lateral. Ainda não está confirmado se o bônus cresce com o nível da bijuu.
          </p>
        </Section>
        <Section title="Ataque de fúria">
          <JutsuList jutsus={[bijuu.furyAttack]} />
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            A bijuu ataca sozinha quando o medidor de fúria enche. O tamanho do medidor e o que faz ele encher
            estão em{" "}
            <Link href="/a-confirmar/" className="text-primary hover:underline">
              A confirmar
            </Link>
            .
          </p>
        </Section>
      </EntryLayout>
    </>
  );
}
