import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Callout } from "@/components/wiki/callout";
import { ClassBadge } from "@/components/wiki/class-badge";
import { EntryLayout } from "@/components/wiki/entry-layout";
import { CardStats } from "@/components/wiki/card-stats";
import { InfoboxRow } from "@/components/wiki/infobox";
import { LikeButton } from "@/components/wiki/like-button";
import { Obtention } from "@/components/wiki/obtention";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge, RarityStars } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { JutsuList } from "@/components/wiki/stats";
import { UpgradePath } from "@/components/wiki/upgrade-path";
import { WikiImage } from "@/components/wiki/wiki-image";
import {
  EQUIPMENT_TYPE_LABELS,
  formatNumber,
  formatStat,
  formatStatBonus,
  FULL_STAT_KEYS,
  FULL_STAT_LABELS,
} from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import {
  getCardBySlug,
  getCardProgression,
  getCards,
  getEquipmentBySlugs,
  getEquipmentSets,
} from "@/lib/repository";
import type { EquipmentType } from "@/types/wiki";

const EQUIPMENT_ORDER: EquipmentType[] = ["arma", "armadura", "bandana"];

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

  const starterSlugs = EQUIPMENT_ORDER.flatMap((type) => card.starterEquipment?.[type] ?? []);
  const [recommended, starter, sets, steps] = await Promise.all([
    getEquipmentBySlugs(card.recommendedEquipment),
    getEquipmentBySlugs(starterSlugs),
    getEquipmentSets(),
    getCardProgression(card),
  ]);
  const jutsuNames = card.jutsus.flatMap((jutsu) => jutsu.name ?? []);

  return (
    <>
      <Topbar items={[{ title: "Cartas", href: "/cartas/" }, { title: card.name }]} />
      <EntryLayout
        header={
          <>
            <PageHeader title={card.name} kind="Carta" lede={card.summary} updatedAt={card.updatedAt}>
              <LikeButton slug={card.slug} name={card.name} />
            </PageHeader>
            <Section
              title="Status"
              className="mb-12"
              description="A força da carta em cada estrela. Escolha a estrela para ver a arte e os números dela."
            >
              {card.levels.length > 0 ? (
                <>
                  <CardStats name={card.name} levels={card.levels} setBonuses={card.setBonuses} />
                  <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
                    Valores do nível 1 de cada estrela, como o Atlas do jogo exibe.
                  </p>
                </>
              ) : (
                <div className="grid gap-6 @xl/main:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] @xl/main:items-start">
                  <WikiImage
                    image={card.image}
                    name={card.name}
                    ratio="4/5"
                    priority
                    className="mx-auto w-full max-w-52 rounded-xl"
                  />
                  <p className="max-w-[60ch]">
                    Esta carta ainda não foi vista no Atlas do jogo, então o Ataque e o HP de cada estrela
                    estão <Pending />. O catálogo do jogo traz só os atributos base, mostrados mais abaixo.
                  </p>
                </div>
              )}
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
              <RarityBadge stars={card.maxStars} plus={card.maxPlus} />
            </InfoboxRow>
            <InfoboxRow label="Obtenção">
              <Obtention card={card} />
            </InfoboxRow>
            {card.inSummonPool !== undefined && (
              <InfoboxRow label="Na invocação" hint="invocacao">
                {card.inSummonPool ? "Sim" : "Não"}
              </InfoboxRow>
            )}
            <InfoboxRow label="Jutsus">
              {jutsuNames.length > 0 ? jutsuNames.join(", ") : <Pending />}
            </InfoboxRow>
          </>
        }
      >
        <Section title="Habilidades" hint="jutsu" description="Os jutsus que esta carta usa na batalha.">
          <JutsuList jutsus={card.jutsus} />
        </Section>

        {card.baseStats && (
          <Section
            title="Atributos base (catálogo)"
            hint="atributos-base"
            description="Os atributos do personagem no catálogo do jogo. Não são os valores de uma estrela específica."
          >
            {card.baseStatsConflict && (
              <Callout title="Não confere com a ficha" className="mb-5">
                <p>
                  O Ataque e o HP vistos no Atlas não batem com estes valores, como acontece nas outras
                  cartas. A wiki mantém os status vistos no jogo.{" "}
                  <Link href="/a-confirmar/#conflitos" className="text-primary hover:underline">
                    Ver conflitos
                  </Link>
                  .
                </p>
              </Callout>
            )}
            <Table aria-label={`Atributos base de ${card.name}`}>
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
                    <TableCell data-numeric>{formatStat(key, card.baseStats![key])}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Section>
        )}

        <Section
          title="Adicional do conjunto"
          hint="adicional-conjunto"
          description="Bônus extra que a carta ganha a partir de 5★+1, quando usa 3 peças de equipamento da mesma raridade."
        >
          {card.setBonuses.length === 0 ? (
            <p className="text-muted-foreground">Nenhum adicional registrado.</p>
          ) : (
            <>
              <Table aria-label={`Adicional do conjunto de ${card.name}`}>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-32">Requisito</TableHead>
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
                {card.levels.length > 0
                  ? "Transcrito do bloco “Adicional do Conjunto” da ficha, completado pelo catálogo do jogo quando faltava alguma linha."
                  : "Do catálogo do jogo: a ficha desta carta ainda não foi vista."}{" "}
                As linhas 5★ +1, +2 e +3 são os mesmos estágios de reforço do caminho de melhoria abaixo. Nas
                cartas registradas, os valores dependem só da classe.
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

        {starter.length > 0 && (
          <Section
            title="Equipamento inicial"
            hint="equipamento"
            description="As peças com que a carta começa, segundo o catálogo do jogo."
          >
            <Table aria-label={`Equipamento inicial de ${card.name}`}>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-28">Tipo</TableHead>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Bônus base</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {starter.map((piece) => (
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
        )}

        {card.fragment && (
          <Section
            title="Fragmentos"
            hint="fragmento"
            description="Fragmentos desta carta, segundo o catálogo do jogo."
          >
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
              {card.fragment.description && (
                <>
                  <dt className="text-muted-foreground">Descrição</dt>
                  <dd>{card.fragment.description}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Onde obter</dt>
              <dd>{card.fragment.source ?? <Pending />}</dd>
              {card.fragment.synthesis && (
                <>
                  <dt className="text-muted-foreground">Síntese</dt>
                  <dd className="tabular-nums">
                    {formatNumber(card.fragment.synthesis.amount)} fragmentos e{" "}
                    {formatNumber(card.fragment.synthesis.silver)} de prata
                  </dd>
                </>
              )}
              {card.fragment.itemSlug && (
                <>
                  <dt className="text-muted-foreground">Página do item</dt>
                  <dd>
                    <Link href={`/itens/${card.fragment.itemSlug}/`} className="text-primary hover:underline">
                      Fragmento de {card.name}
                    </Link>
                  </dd>
                </>
              )}
            </dl>
          </Section>
        )}

        {recommended.length > 0 && (
          <Section title="Equipamentos recomendados" hint="equipamento">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-28">Tipo</TableHead>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Raridade</TableHead>
                  <TableHead>Bônus</TableHead>
                  <TableHead>Set</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...recommended]
                  .sort((a, b) => EQUIPMENT_ORDER.indexOf(a.type) - EQUIPMENT_ORDER.indexOf(b.type))
                  .map((piece) => {
                    const set = sets.find((s) => s.slug === piece.setSlug);
                    return (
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
