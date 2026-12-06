import { ArrowRight } from "lucide-react";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pending } from "@/components/wiki/pending";
import { WikiImage } from "@/components/wiki/wiki-image";
import {
  IN_DEVELOPMENT_SLUG,
  InDevelopmentPage,
  inDevelopmentMetadata,
  staticParamsOrPlaceholder,
} from "@/components/wiki/in-development-page";
import { EQUIPMENT_TYPE_LABELS } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import {
  getCardsStartingWith,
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
    description: `${piece.summary} Nomes por estrela, materiais de melhoria e cartas que começam com este equipamento.`,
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
    getCardsStartingWith(piece.slug),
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
            <InfoboxRow label="Tipo" hint="slot">
              {EQUIPMENT_TYPE_LABELS[piece.type]}
            </InfoboxRow>
            <InfoboxRow label="Raridade inicial">
              <RarityStars stars={piece.stars} />
            </InfoboxRow>
            {piece.upgrades?.length ? (
              <InfoboxRow label="Melhoria até">
                <RarityBadge stars={piece.upgrades.at(-1)!.to.stars} plus={piece.upgrades.at(-1)!.to.plus} />
              </InfoboxRow>
            ) : null}
            <InfoboxRow label="Set">
              {set ? (
                <Link href={`/equipamentos/sets/${set.slug}/`} className="text-primary hover:underline">
                  {set.name}
                </Link>
              ) : (
                <span className="text-muted-foreground">Nenhum</span>
              )}
            </InfoboxRow>
            <InfoboxHeading>Bônus base</InfoboxHeading>
            <StatRows stats={piece.statBonus} prefix="+" />
          </>
        }
      >
        <Section
          title="Nomes por estrela"
          description="O equipamento muda de nome e de aparência conforme sobe de estrela. Textos do jogo."
        >
          {piece.forms?.length ? (
            <ul className="grid gap-3">
              {piece.forms.map((form) => (
                <li
                  key={form.fromStars}
                  className="grid items-start gap-x-4 gap-y-2 rounded-xl border border-border bg-card p-4 sm:grid-cols-[3.5rem_minmax(0,1fr)]"
                >
                  {form.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={form.image.src}
                      width={form.image.width}
                      height={form.image.height}
                      alt={form.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-14 rounded-md border border-border bg-muted object-contain"
                    />
                  ) : (
                    <span
                      className="size-14 rounded-md border border-dashed border-border bg-muted"
                      aria-hidden
                    />
                  )}
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-base font-semibold">
                      {form.name}
                      <span className="text-xs font-normal text-muted-foreground">a partir de</span>
                      <RarityBadge stars={form.fromStars} />
                    </h3>
                    <p className="mt-1 leading-relaxed">{form.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              O catálogo não traz nomes nem textos por estrela para esta peça. <Pending />
            </p>
          )}
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            O bônus de cada estrela não está no catálogo extraído; a ficha mostra o bônus base. <Pending />
          </p>
        </Section>

        <Section
          title="Materiais de melhoria"
          id="melhorias"
          description="O que cada melhoria consome, segundo o catálogo do jogo."
        >
          {piece.upgrades?.length ? (
            <Table aria-label={`Materiais de melhoria de ${piece.name}`}>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-44">Etapa</TableHead>
                  <TableHead>Materiais</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {piece.upgrades.map((step) => (
                  <TableRow key={`${step.from.stars}-${step.from.plus ?? 0}`}>
                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <RarityBadge stars={step.from.stars} plus={step.from.plus} />
                        <ArrowRight aria-hidden className="size-3.5 text-muted-foreground" />
                        <span className="sr-only">para</span>
                        <RarityBadge stars={step.to.stars} plus={step.to.plus} />
                      </span>
                    </TableCell>
                    <TableCell>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1">
                        {step.costs.map((cost) => (
                          <li key={cost.itemSlug} className="whitespace-nowrap">
                            <span className="tabular-nums">{cost.quantity.toLocaleString("pt-BR")}×</span>{" "}
                            <Link href={`/itens/${cost.itemSlug}/`} className="text-primary hover:underline">
                              {cost.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground">
              Nenhuma melhoria registrada. <Pending />
            </p>
          )}
          <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
            No catálogo, cada etapa é indexada pela estrela atual da peça; o certificado pedido em cada uma
            confirma a estrela seguinte. Se a etapa também cobra prata, o catálogo não informa.
          </p>
        </Section>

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
                  <span className="w-20 text-sm text-muted-foreground">
                    {EQUIPMENT_TYPE_LABELS[other.type]}
                  </span>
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

        <Section
          title="Cartas que começam com este equipamento"
          description="Segundo o catálogo do jogo. A wiki ainda não registra recomendações de equipamento."
        >
          {users.length === 0 ? (
            <p className="text-muted-foreground">Nenhuma carta começa com este equipamento.</p>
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
