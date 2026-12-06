import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { InfoboxHeading, InfoboxRow } from "@/components/wiki/infobox";
import { Pending } from "@/components/wiki/pending";
import { Section } from "@/components/wiki/section";
import { JutsuList, StatRows } from "@/components/wiki/stats";
import { ClassBadge } from "@/components/wiki/class-badge";
import { RarityStars } from "@/components/wiki/rarity";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatNumber, formatStat, FULL_STAT_KEYS, FULL_STAT_LABELS } from "@/lib/format";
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
    description: `${bijuu.summary} Ataque base, medidor de fúria e atributos em batalha.`,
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
            {bijuu.stars && (
              <InfoboxRow label="Raridade">
                <RarityStars stars={bijuu.stars} />
              </InfoboxRow>
            )}
            <InfoboxRow label="Nível máximo">{bijuu.levelMax ?? <Pending />}</InfoboxRow>
            <InfoboxRow label="Ataque base">
              {bijuu.ataque !== undefined ? formatNumber(bijuu.ataque) : <Pending />}
            </InfoboxRow>
            <InfoboxRow label="Obtenção">{bijuu.source ?? <Pending />}</InfoboxRow>
            <InfoboxHeading>Fúria</InfoboxHeading>
            <InfoboxRow label="Medidor" hint="furia">
              {bijuu.furyMax ?? <Pending />}
            </InfoboxRow>
            <InfoboxRow label="Por ataque">{bijuu.furyPerAttack ?? <Pending />}</InfoboxRow>
            <InfoboxRow label="No início">{bijuu.furyInitial ?? <Pending />}</InfoboxRow>
            <InfoboxRow label="Ataque de fúria">{bijuu.furyAttack?.name ?? <Pending />}</InfoboxRow>
            <InfoboxHeading>Bônus de equipe</InfoboxHeading>
            {bijuu.teamBonus ? (
              <StatRows stats={bijuu.teamBonus} prefix="+" />
            ) : (
              <InfoboxRow label="Bônus">
                <Pending />
              </InfoboxRow>
            )}
          </>
        }
      >
        <Section title="Bônus de equipe">
          <p className="max-w-[68ch]">
            No início da batalha, a bijuu concede um bônus a todas as cartas da equipe.{" "}
            {bijuu.teamBonus
              ? "Os valores estão na ficha lateral."
              : "O catálogo extraído do jogo não traz esse bônus, então ele está"}{" "}
            {!bijuu.teamBonus && <Pending />}
          </p>
        </Section>
        <Section title="Ataque de fúria">
          {bijuu.furyAttack ? (
            <JutsuList jutsus={[bijuu.furyAttack]} />
          ) : (
            <p className="max-w-[68ch]">
              O golpe de fúria ainda está <Pending />. No catálogo, ele aponta para o código{" "}
              <code className="text-sm">{bijuu.furySkillCode}</code>, que é o código de um jutsu de carta; por
              isso a wiki não usa esse texto.
            </p>
          )}
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            A bijuu ataca sozinha quando o medidor de fúria enche.
            {bijuu.furyMax !== undefined &&
              ` Pelo catálogo, o medidor vai até ${bijuu.furyMax}, começa a batalha com ${bijuu.furyInitial ?? "?"} e ganha ${bijuu.furyPerAttack ?? "?"} a cada ataque.`}{" "}
            O que exatamente conta como “ataque” está em{" "}
            <Link href="/a-confirmar/" className="text-primary hover:underline">
              A confirmar
            </Link>
            .
          </p>
        </Section>
        {bijuu.battle && (
          <Section
            title="Atributos em batalha"
            description="A bijuu também aparece no catálogo de personagens, como unidade de batalha. Estes são os atributos e jutsus dessa unidade."
          >
            <p className="mb-4 flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Classe:</span>
              <ClassBadge value={bijuu.battle.class} />
            </p>
            <Table aria-label={`Atributos em batalha de ${bijuu.name}`}>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Atributo</TableHead>
                  <TableHead data-numeric>Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {FULL_STAT_KEYS.map((key) => (
                  <TableRow key={key}>
                    <TableCell>{FULL_STAT_LABELS[key]}</TableCell>
                    <TableCell data-numeric>{formatStat(key, bijuu.battle!.stats[key])}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <h3 className="mt-8 mb-3 text-base font-semibold">Jutsus da unidade</h3>
            <JutsuList jutsus={bijuu.battle.jutsus} />
          </Section>
        )}
      </EntryLayout>
    </>
  );
}
