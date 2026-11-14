import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { EquipmentTable, type EquipmentRow } from "@/components/wiki/equipment-table";
import { SetRule } from "@/components/wiki/set-rule";
import { pageMetadata } from "@/lib/metadata";
import { getEquipment, getEquipmentSets } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Equipamentos",
  description: "Equipamentos de Ninja Return Legends por raridade e slot, com bônus de status e sets.",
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
        lede="Cada carta tem 3 slots de equipamento. Os equipamentos vão de 1★ a 6★ e somam seus bônus aos status da carta."
        mock={equipment.some((piece) => piece.mock)}
      />
      <div className="mb-8">
        <SetRule compact />
      </div>
      <EquipmentTable data={rows} />
    </>
  );
}
