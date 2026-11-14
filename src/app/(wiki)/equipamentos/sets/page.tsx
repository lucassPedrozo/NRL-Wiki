import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { SetRule } from "@/components/wiki/set-rule";
import { formatStatBonus } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getEquipmentBySlugs, getEquipmentSets } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Sets de equipamento",
  description: "Sets de equipamento de Ninja Return Legends e a regra do bônus de set a partir de 5★.",
  path: "/equipamentos/sets/",
});

export default async function SetsPage() {
  const sets = await getEquipmentSets();
  const rows = await Promise.all(
    sets.map(async (set) => ({ set, pieces: await getEquipmentBySlugs(set.pieces) })),
  );

  return (
    <>
      <Topbar items={[{ title: "Equipamentos", href: "/equipamentos/" }, { title: "Sets" }]} />
      <PageHeader
        title="Sets de equipamento"
        icon="sets"
        kind="Catálogo"
        lede="Um set reúne 3 peças, uma para cada slot, da mesma raridade. Completar o set na mesma carta ativa um bônus adicional."
        mock={sets.some((set) => set.mock)}
      />

      <Section title="Como funciona o bônus">
        <SetRule />
        <ul className="prose-wiki mt-5 text-base">
          <li>O bônus só existe a partir de 5★. Peças de raridade menor não formam set.</li>
          <li>As 3 peças precisam estar equipadas na mesma carta.</li>
          <li>O bônus se soma aos status que cada peça já concede individualmente.</li>
        </ul>
      </Section>

      <Section title="Sets catalogados">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Set</TableHead>
              <TableHead>Raridade</TableHead>
              <TableHead>Peças</TableHead>
              <TableHead>Bônus de set</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ set, pieces }) => (
              <TableRow key={set.slug}>
                <TableCell>
                  <Link
                    href={`/equipamentos/sets/${set.slug}/`}
                    className="font-medium whitespace-nowrap hover:text-primary hover:underline"
                  >
                    {set.name}
                  </Link>
                </TableCell>
                <TableCell>
                  <RarityBadge stars={set.stars} />
                </TableCell>
                <TableCell>
                  <ul>
                    {pieces.map((piece) => (
                      <li key={piece.slug} className="whitespace-nowrap">
                        <Link
                          href={`/equipamentos/${piece.slug}/`}
                          className="hover:text-primary hover:underline"
                        >
                          {piece.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell>{set.bonus ? formatStatBonus(set.bonus) : <Pending />}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>
    </>
  );
}
