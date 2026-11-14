import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ClassBadge } from "@/components/wiki/class-badge";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { CardStats } from "@/components/wiki/card-stats";
import { InfoboxRow } from "@/components/wiki/infobox";
import { Obtention } from "@/components/wiki/obtention";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge, RarityStars } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { JutsuList } from "@/components/wiki/stats";
import { UpgradePath } from "@/components/wiki/upgrade-path";
import { formatStatBonus } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import {
  getCardBySlug,
  getCardProgression,
  getCards,
  getEquipmentBySlugs,
  getEquipmentSets,
} from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const cards = await getCards();
  return cards.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props) {
  const card = await getCardBySlug((await params).slug);
  if (!card) return {};
  return pageMetadata({
    title: `${card.name} (${card.class})`,
    description: `${card.summary} Status de ${card.stars}★ a ${card.maxStars}★, jutsus, adicional do conjunto e caminho de melhoria.`,
    path: `/cartas/${card.slug}/`,
  });
}

export default async function CardPage({ params }: Props) {
  const card = await getCardBySlug((await params).slug);
  if (!card) notFound();

  const [recommended, sets, steps] = await Promise.all([
    getEquipmentBySlugs(card.recommendedEquipment),
    getEquipmentSets(),
    getCardProgression(card),
  ]);

  return (
    <>
      <Topbar items={[{ title: "Cartas", href: "/cartas/" }, { title: card.name }]} />
      <EntryLayout
        header={
          <>
            <PageHeader
              title={card.name}
              kind="Carta"
              lede={card.summary}
              mock={card.mock}
              updatedAt={card.updatedAt}
            />
            <Section
              title="Status"
              className="mb-12"
              description="A força da carta em cada estrela. Escolha a estrela para ver a arte e os números dela."
            >
              <CardStats name={card.name} levels={card.levels} setBonuses={card.setBonuses} />
              <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
                Valores do nível 1 de cada estrela, como o Atlas do jogo exibe. A coluna “Sem rótulo” é um
                quinto valor da ficha, mostrado com um ícone de ninja; o que ele representa está <Pending />.
              </p>
            </Section>
          </>
        }
        title={card.name}
        facts={
          <>
            <InfoboxRow label="Classe" hint="classe">
              <ClassBadge value={card.class} />
            </InfoboxRow>
            <InfoboxRow label="Raridade inicial" hint="raridade-inicial">
              <RarityStars stars={card.stars} />
            </InfoboxRow>
            <InfoboxRow label="Estrela máxima" hint="estrela-maxima">
              <RarityBadge stars={card.maxStars} />
            </InfoboxRow>
            <InfoboxRow label="Obtenção">
              <Obtention card={card} />
            </InfoboxRow>
            <InfoboxRow label="Elemento">{card.element ?? <Pending />}</InfoboxRow>
            <InfoboxRow label="Jutsus">{card.jutsus.map((jutsu) => jutsu.name).join(", ")}</InfoboxRow>
          </>
        }
      >
        <Section title="Habilidades" hint="jutsu" description="Os jutsus que esta carta usa na batalha.">
          <JutsuList jutsus={card.jutsus} />
        </Section>

        <Section
          title="Adicional do conjunto"
          hint="adicional-conjunto"
          description="Bônus extra que a carta ganha nos estágios finais da evolução."
        >
          {card.setBonuses.length === 0 ? (
            <p className="text-muted-foreground">Nenhum adicional registrado.</p>
          ) : (
            <>
              <Table aria-label={`Adicional do conjunto de ${card.name}`}>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Requisito</TableHead>
                    <TableHead>Bônus</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {card.setBonuses.map((row) => (
                    <TableRow key={`${row.stars}-${row.plus ?? 0}`}>
                      <TableCell>
                        <RarityBadge stars={row.stars} plus={row.plus} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{formatStatBonus(row.bonus)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
                Transcrito do bloco “Adicional do Conjunto” da ficha. As linhas 5★ +1, +2 e +3 são os mesmos
                estágios de reforço do caminho de melhoria abaixo. Nas cartas registradas, os valores dependem
                só da classe.
              </p>
            </>
          )}
        </Section>

        <Section
          title="Caminho de melhoria"
          hint="reforco"
          description="O que cada etapa de evolução consome, da estrela inicial até 6★."
        >
          <UpgradePath steps={steps} cardName={card.name} />
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            A progressão é a mesma para todas as cartas. Veja o{" "}
            <Link href="/guias/melhoria-de-cartas/" className="text-primary hover:underline">
              guia de melhoria de cartas
            </Link>
            .
          </p>
        </Section>

        {recommended.length > 0 && (
          <Section title="Equipamentos recomendados" hint="equipamento">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Slot</TableHead>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Raridade</TableHead>
                  <TableHead>Bônus</TableHead>
                  <TableHead>Set</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...recommended]
                  .sort((a, b) => a.slot - b.slot)
                  .map((piece) => {
                    const set = sets.find((s) => s.slug === piece.setSlug);
                    return (
                      <TableRow key={piece.slug}>
                        <TableCell className="tabular-nums">{piece.slot}</TableCell>
                        <TableCell>
                          <Link
                            href={`/equipamentos/${piece.slug}/`}
                            className="font-medium whitespace-nowrap hover:text-primary hover:underline"
                          >
                            {piece.name}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <RarityBadge stars={piece.stars} />
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {formatStatBonus(piece.statBonus)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {set ? (
                            <Link
                              href={`/equipamentos/sets/${set.slug}/`}
                              className="hover:text-primary hover:underline"
                            >
                              {set.name}
                            </Link>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </Section>
        )}
      </EntryLayout>
    </>
  );
}
