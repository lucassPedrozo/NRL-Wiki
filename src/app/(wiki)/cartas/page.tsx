import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Callout } from "@/components/wiki/callout";
import { CardHighlights } from "@/components/wiki/card-highlights";
import { CardsTable, type CardRow } from "@/components/wiki/cards-table";
import { UNOBTAINABLE_LABEL } from "@/components/wiki/obtention";
import { Section } from "@/components/wiki/section";
import { pageMetadata } from "@/lib/metadata";
import { getCards } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Cartas",
  description:
    "Lista de cartas de Ninja Return Legends com classe, raridade, ataque, HP, jutsus e obtenção, com filtros e comparação.",
  path: "/cartas/",
});

export default async function CardsPage() {
  const cards = await getCards();
  const rows: CardRow[] = cards.map((card) => ({
    slug: card.slug,
    name: card.name,
    summary: card.summary,
    stars: card.stars,
    class: card.class,
    material: card.material,
    unobtainable: card.unobtainable,
    obtainedFrom: card.obtainedFrom ?? (card.unobtainable ? UNOBTAINABLE_LABEL : undefined),
    setBonuses: card.setBonuses,
    jutsuNames: card.jutsus.flatMap((jutsu) => [jutsu.name ?? "", ...(jutsu.altNames ?? [])]).filter(Boolean),
    activeJutsu: card.jutsus.find((jutsu) => jutsu.kind === "ativa")?.name,
    hasPassive: card.jutsus.some((jutsu) => jutsu.kind === "passiva"),
    image: card.image?.src,
    levels: card.levels.map(({ stars, ataque, vida, image }) => ({
      stars,
      ataque,
      vida,
      image: image?.src,
    })),
  }));

  return (
    <>
      <Topbar items={[{ title: "Cartas" }]} />
      <PageHeader
        title="Cartas"
        icon="cartas"
        kind="Catálogo"
        lede="Todos os personagens do jogo, com classe, força e jutsus. Busque pelo nome, filtre por raridade ou classe e toque em uma carta para ver tudo sobre ela."
      />
      <Section
        title="Destaques"
        id="destaques"
        description="As cartas que se saem melhor em cada critério, cada uma no nível mais alto. Entram todas as cartas, inclusive as indisponíveis no momento."
      >
        <CardHighlights cards={cards} />
      </Section>
      <Section title="Todas as cartas" id="todas">
        <Callout title="Dica: compare cartas lado a lado" tone="tip" className="mb-6">
          <p>
            Toque no botão <strong className="font-semibold text-foreground">+</strong> ao lado de até 4
            cartas e depois em <strong className="font-semibold text-foreground">Comparar</strong>. Os botões
            com <strong className="font-semibold text-foreground">?</strong> explicam cada opção da lista.
          </p>
        </Callout>
        <CardsTable data={rows} />
      </Section>
    </>
  );
}
