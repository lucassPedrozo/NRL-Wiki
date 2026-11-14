import { ArrowRight, Flame, Users } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { InDevelopment } from "@/components/wiki/in-development";
import { LabelWithTip } from "@/components/wiki/info-tip";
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
        kind="Catálogo"
        lede="Bijuus são invocações que lutam ao lado da sua equipe. No início da batalha, elas fortalecem todas as cartas. Durante o combate, um medidor de fúria enche e, quando completo, a bijuu ataca sozinha."
      />
      {bijuus.length === 0 && <InDevelopment />}
      <ul className="stagger grid gap-4 @3xl/main:grid-cols-2 @6xl/main:grid-cols-3">
        {bijuus.map((bijuu, index) => (
          <li key={bijuu.slug} style={{ "--i": index } as CSSProperties}>
            <article className="lift group relative flex h-full flex-col rounded-xl border border-border bg-card p-5">
              <h2 className="text-lg">
                <Link
                  href={`/bijuus/${bijuu.slug}/`}
                  className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-xl"
                >
                  {bijuu.name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{bijuu.summary}</p>
              <dl className="mt-4 grid gap-3 border-t border-border pt-4 text-sm">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="size-3.5" aria-hidden />
                    Bônus para a equipe
                  </dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{formatStatBonus(bijuu.teamBonus)}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Flame className="size-3.5" aria-hidden />
                    {/* A dica fica acima do link que cobre o cartão. */}
                    <LabelWithTip term="furia" className="relative z-10">
                      Ataque de fúria
                    </LabelWithTip>
                  </dt>
                  <dd className="mt-0.5">
                    <span className="font-medium">{bijuu.furyAttack.name}</span>
                    <span className="mt-0.5 block text-muted-foreground">{bijuu.furyAttack.description}</span>
                  </dd>
                </div>
              </dl>
              <span
                aria-hidden
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary"
              >
                Ver detalhes
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
