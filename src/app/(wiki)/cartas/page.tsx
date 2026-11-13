import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { CardsTable, type CardRow } from "@/components/wiki/cards-table";
import { UNOBTAINABLE_LABEL } from "@/components/wiki/obtention";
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
    jutsuNames: card.jutsus.map((jutsu) => jutsu.name),
    activeJutsu: card.jutsus.find((jutsu) => jutsu.kind === "ativa")?.name,
    hasPassive: card.jutsus.some((jutsu) => jutsu.kind === "passiva"),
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
        lede="Personagens da equipe, com classe, status e jutsus. Escolha a estrela dos status (“Máx.” mostra cada carta na maior estrela registrada), some o adicional do conjunto e marque até 4 cartas no botão + para compará-las lado a lado."
        mock={cards.some((card) => card.mock)}
      />
      <CardsTable data={rows} />
    </>
  );
}
