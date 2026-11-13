import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pending } from "@/components/wiki/pending";
import { ITEM_CATEGORY_LABELS } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getItems } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Itens",
  description: "Materiais, moedas e consumíveis de Ninja Return Legends: para que servem e como obter.",
  path: "/itens/",
});

export default async function ItemsPage() {
  const items = await getItems();
  return (
    <>
      <Topbar items={[{ title: "Itens" }]} />
      <PageHeader
        title="Itens"
        icon="itens"
        lede="Materiais, moedas e consumíveis usados na progressão. As fontes e taxas de obtenção ainda estão em confirmação."
        mock={items.some((item) => item.mock)}
      />
      <Table aria-label="Lista de itens">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Item</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Uso</TableHead>
            <TableHead>Obtenção</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.slug}>
              <TableCell>
                <Link
                  href={`/itens/${item.slug}/`}
                  className="font-medium whitespace-nowrap hover:text-primary hover:underline"
                >
                  {item.name}
                </Link>
              </TableCell>
              <TableCell className="whitespace-nowrap">{ITEM_CATEGORY_LABELS[item.category]}</TableCell>
              <TableCell>{item.usedFor}</TableCell>
              <TableCell>{item.source ?? <Pending />}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
