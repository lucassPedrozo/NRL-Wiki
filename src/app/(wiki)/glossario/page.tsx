import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Toc } from "@/components/layout/toc";
import { Topbar } from "@/components/layout/topbar";
import { GLOSSARY, type GlossaryTerm } from "@/lib/glossary";
import { pageMetadata } from "@/lib/metadata";
import { slugify } from "@/lib/slugify";

export const metadata = pageMetadata({
  title: "Glossário",
  description:
    "O que significa cada termo de Ninja Return Legends: raridade, reforço, classe, jutsu, bijuu, runa, set e os sinais usados na wiki.",
  path: "/glossario/",
});

export default function GlossaryPage() {
  const groups = Object.values(GLOSSARY);
  const toc = groups.map((group) => ({ id: slugify(group.title), title: group.title, level: 2 as const }));

  return (
    <>
      <Topbar items={[{ title: "Glossário" }]} />
      <div className="flex gap-10">
        <div className="min-w-0 flex-1">
          <PageHeader
            title="Glossário"
            kind="Ajuda"
            icon="glossario"
            lede="Os termos do jogo e da wiki explicados em uma ou duas frases. Nas outras páginas, o botão ? ao lado de um termo abre a mesma explicação."
          />

          <div className="space-y-14">
            {groups.map((group) => {
              const id = slugify(group.title);
              return (
                <section key={group.title} aria-labelledby={id} className="reveal">
                  <h2 id={id} className="mb-4 border-b border-border pb-2.5 text-xl">
                    {group.title}
                  </h2>
                  <dl className="grid gap-3 @3xl/main:grid-cols-2">
                    {Object.entries<GlossaryTerm>(group.terms).map(([key, entry]) => (
                      <div
                        key={key}
                        id={key}
                        className="rounded-xl border border-border bg-card p-4 transition-colors target:border-primary target:bg-primary-soft/40"
                      >
                        <dt className="font-semibold">{entry.term}</dt>
                        <dd className="mt-1 leading-relaxed text-muted-foreground">
                          {entry.short}
                          {entry.more && <span className="mt-1.5 block">{entry.more}</span>}
                          {entry.href && (
                            <Link
                              href={entry.href}
                              className="mt-2 flex w-fit items-center gap-1 text-sm font-medium text-primary hover:underline"
                            >
                              Saber mais
                              <ArrowRight className="size-3.5" aria-hidden />
                            </Link>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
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
