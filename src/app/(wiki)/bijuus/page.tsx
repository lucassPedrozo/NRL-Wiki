import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatStatBonus } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getBijuus } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Bijuus",
  description: "Bijuus de Ninja Return Legends: bônus de equipe no início da batalha e ataque de fúria.",
  path: "/bijuus/",
});

export default async function BijuusPage() {
  const bijuus = await getBijuus();
  return (
    <>
      <Topbar items={[{ title: "Bijuus" }]} />
      <PageHeader
        title="Bijuus"
        icon="bijuus"
        lede="Bijuus são invocações. No início da batalha, concedem um bônus a toda a equipe. Durante o combate, um medidor de fúria enche e, quando completo, a bijuu ataca sozinha."
        mock={bijuus.some((bijuu) => bijuu.mock)}
      />
      <Table aria-label="Lista de bijuus">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Bijuu</TableHead>
            <TableHead>Bônus de equipe</TableHead>
            <TableHead>Ataque de fúria</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bijuus.map((bijuu) => (
            <TableRow key={bijuu.slug}>
              <TableCell>
                <Link
                  href={`/bijuus/${bijuu.slug}/`}
                  className="font-medium whitespace-nowrap hover:text-primary hover:underline"
                >
                  {bijuu.name}
                </Link>
              </TableCell>
              <TableCell className="whitespace-nowrap">{formatStatBonus(bijuu.teamBonus)}</TableCell>
              <TableCell>
                <span className="font-medium">{bijuu.furyAttack.name}</span>
                <span className="block text-muted-foreground">{bijuu.furyAttack.description}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
