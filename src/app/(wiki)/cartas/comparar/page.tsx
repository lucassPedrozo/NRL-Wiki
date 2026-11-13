import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { CardCompare, type CompareCard } from "@/components/wiki/card-compare";
import { pageMetadata } from "@/lib/metadata";
import { getCards } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Comparar cartas",
  description:
    "Compare até 4 cartas de Ninja Return Legends lado a lado: status por estrela, jutsus e obtenção.",
  path: "/cartas/comparar/",
});

export default async function ComparePage() {
  const cards = await getCards();
  const data: CompareCard[] = cards.map(
    ({
      slug,
      name,
      class: cls,
      stars,
      levels,
      jutsus,
      setBonuses,
      obtainedFrom,
      unobtainable,
      material,
    }) => ({
      slug,
      name,
      class: cls,
      stars,
      levels,
      jutsus,
      setBonuses,
      obtainedFrom,
      unobtainable,
      material,
    }),
  );

  return (
    <>
      <Topbar items={[{ title: "Cartas", href: "/cartas/" }, { title: "Comparar" }]} />
      <PageHeader
        title="Comparar cartas"
        icon="cartas"
        lede="Até 4 cartas lado a lado. O maior valor de cada status fica destacado. O endereço desta página guarda a comparação, então dá para compartilhar o link."
      />
      {/* useSearchParams exige Suspense no export estático. */}
      <Suspense fallback={<p className="text-sm text-muted-foreground">Carregando comparação…</p>}>
        <CardCompare cards={data} />
      </Suspense>
    </>
  );
}
