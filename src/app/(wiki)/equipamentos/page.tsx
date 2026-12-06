import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EquipmentTable, type EquipmentRow } from "@/components/wiki/equipment-table";
import { InDevelopment } from "@/components/wiki/in-development";
import { SetRule } from "@/components/wiki/set-rule";
import { pageMetadata } from "@/lib/metadata";
import { getEquipment, getEquipmentSets } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Equipamentos",
  description:
    "Equipamentos de Ninja Return Legends: bônus, nomes por estrela, materiais de melhoria e como as 3 peças da mesma raridade liberam o adicional do conjunto.",
  path: "/equipamentos/",
});

export default async function EquipmentPage() {
  const [equipment, sets] = await Promise.all([getEquipment(), getEquipmentSets()]);
  const rows: EquipmentRow[] = equipment.map(
    ({ slug, name, summary, stars, type, statBonus, setSlug, image, forms }) => {
      const set = sets.find((s) => s.slug === setSlug);
      return {
        slug,
        name,
        summary,
        stars,
        type,
        statBonus,
        image: image?.src,
        formNames: (forms ?? []).map((form) => form.name).filter((formName) => formName !== name),
        set: set && { slug: set.slug, name: set.name },
      };
    },
  );

  return (
    <>
      <Topbar items={[{ title: "Equipamentos" }]} />
      <PageHeader
        title="Equipamentos"
        icon="equipamentos"
        kind="Catálogo"
        lede="Armas, armaduras e bandanas que a carta equipa para somar bônus aos status dela. Cada peça muda de nome conforme sobe de estrela. Com 3 peças da mesma raridade, a carta também ganha o próprio adicional do conjunto."
      />
      <div className="mb-8">
        <SetRule compact />
      </div>
      {rows.length > 0 ? <EquipmentTable data={rows} /> : <InDevelopment />}
    </>
  );
}
