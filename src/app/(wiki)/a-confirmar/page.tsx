import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Toc } from "@/components/layout/toc";
import { pageMetadata } from "@/lib/metadata";
import { getGaps } from "@/lib/repository";
import { slugify } from "@/lib/slugify";

export const metadata = pageMetadata({
  title: "A confirmar",
  description:
    "Regras de Ninja Return Legends que ainda não foram confirmadas e as páginas afetadas por elas.",
  path: "/a-confirmar/",
});

export default async function GapsPage() {
  const gaps = await getGaps();
  const toc = gaps.map((gap) => ({ id: slugify(gap.topic), title: gap.topic, level: 2 as const }));

  return (
    <>
      <Topbar items={[{ title: "A confirmar" }]} />
      <div className="flex gap-10">
        <div className="min-w-0 flex-1">
          <PageHeader
            title="A confirmar"
            kind="Em construção"
            lede="Pontos do jogo que esta wiki ainda não conseguiu verificar. Enquanto uma regra estiver aqui, as páginas afetadas mostram “a confirmar” no lugar do valor, sem números inventados."
          />

          <p className="mb-8 text-sm text-muted-foreground">
            <span className="text-foreground tabular-nums">{gaps.length}</span> lacunas abertas. A lista é
            montada a partir dos campos vazios nos dados da wiki e atualiza sozinha quando uma informação é
            preenchida.
          </p>

          <div className="space-y-10">
            {gaps.map((gap) => {
              const id = slugify(gap.topic);
              return (
                <section key={gap.topic} aria-labelledby={id}>
                  <h2 id={id} className="mb-2 border-b border-border pb-1.5 text-xl">
                    {gap.topic}
                  </h2>
                  <p className="max-w-[68ch]">{gap.description}</p>
                  <div className="mt-3 grid gap-x-4 text-sm sm:grid-cols-[5rem_minmax(0,1fr)]">
                    <p className="text-muted-foreground">Afeta</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                      {gap.affects.map((page) => (
                        <li key={page.href}>
                          <Link href={page.href} className="hover:text-primary hover:underline">
                            {page.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
        <Toc entries={toc} />
      </div>
    </>
  );
}
