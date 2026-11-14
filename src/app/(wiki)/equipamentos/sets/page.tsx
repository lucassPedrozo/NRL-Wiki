import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { InDevelopment } from "@/components/wiki/in-development";
import { RarityBadge } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { SetRule } from "@/components/wiki/set-rule";
import { pageMetadata } from "@/lib/metadata";
import { getEquipmentBySlugs, getEquipmentSets } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Sets de equipamento",
  description:
    "Sets de equipamento de Ninja Return Legends e como as 3 peças da mesma raridade liberam o adicional do conjunto da carta.",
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
        lede="Um set reúne 3 peças, uma para cada slot, da mesma raridade. Com as 3 equipadas na mesma carta, ela ganha o próprio adicional do conjunto."
      />

      <Section title="Como funciona o bônus">
        <SetRule />
        <ul className="prose-wiki mt-5 text-base">
          <li>As 3 peças precisam estar equipadas na mesma carta e ter a mesma raridade.</li>
          <li>
            O bônus é o <strong>Adicional do Conjunto</strong> da própria carta: o valor muda de carta para
            carta e está na página de cada uma.
          </li>
          <li>Ele começa em 5★+1 e cresce em 5★+2, 5★+3 e 6★, acumulando as linhas anteriores.</li>
          <li>O bônus se soma aos status que cada peça já concede individualmente.</li>
        </ul>
      </Section>

      <Section title="Sets catalogados">
        {rows.length === 0 ? (
          <InDevelopment />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Set</TableHead>
                <TableHead>Raridade</TableHead>
                <TableHead>Peças</TableHead>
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Section>
    </>
  );
}
