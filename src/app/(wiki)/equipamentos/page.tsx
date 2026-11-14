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
    "Equipamentos de Ninja Return Legends e como as 3 peças da mesma raridade liberam o adicional do conjunto.",
  path: "/equipamentos/",
});

export default async function EquipmentPage() {
  const [equipment, sets] = await Promise.all([getEquipment(), getEquipmentSets()]);
  const rows: EquipmentRow[] = equipment.map(({ slug, name, summary, stars, slot, statBonus, setSlug }) => {
    const set = sets.find((s) => s.slug === setSlug);
    return { slug, name, summary, stars, slot, statBonus, set: set && { slug: set.slug, name: set.name } };
  });

  return (
    <>
      <Topbar items={[{ title: "Equipamentos" }]} />
      <PageHeader
        title="Equipamentos"
        icon="equipamentos"
        kind="Catálogo"
        lede="Peças que a carta equipa para somar bônus aos status dela. Com 3 peças da mesma raridade, a carta também ganha o próprio adicional do conjunto."
      />
      <div className="mb-8">
        <SetRule compact />
      </div>
      {rows.length > 0 ? <EquipmentTable data={rows} /> : <InDevelopment />}
    </>
  );
}
