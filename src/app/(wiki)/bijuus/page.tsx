import { ArrowRight, Flame, Users } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { InDevelopment } from "@/components/wiki/in-development";
import { Pending } from "@/components/wiki/pending";
import { LabelWithTip } from "@/components/wiki/info-tip";
import { formatStatBonus } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getBijuus } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Bijuus",
  description:
    "Bijuus de Ninja Return Legends: raridade, ataque base, medidor de fúria, bônus de equipe e atributos em batalha.",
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
        lede="Bijuus são invocações que lutam ao lado da sua equipe. No início da batalha, elas fortalecem todas as cartas. Durante o combate, um medidor de fúria enche e, quando completo, a bijuu ataca sozinha. Ataque, nível máximo e medidor de fúria vêm do catálogo do jogo."
      />
      {bijuus.length === 0 && <InDevelopment />}
      <ul className="stagger grid gap-4 @3xl/main:grid-cols-2 @6xl/main:grid-cols-3">
        {bijuus.map((bijuu, index) => (
          <li key={bijuu.slug} style={{ "--i": index } as CSSProperties}>
            <article className="lift group relative flex h-full flex-col rounded-xl border border-border bg-card p-5">
              {bijuu.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={bijuu.image.src}
                  width={bijuu.image.width}
                  height={bijuu.image.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="mb-4 aspect-square w-full rounded-lg bg-muted object-contain p-2"
                />
              )}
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
                  <dd className="relative z-10 mt-0.5 justify-self-start font-medium tabular-nums">
                    {bijuu.teamBonus ? formatStatBonus(bijuu.teamBonus) : <Pending />}
                  </dd>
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
                    {bijuu.furyMax !== undefined && (
                      <span className="block text-muted-foreground tabular-nums">
                        Medidor {bijuu.furyMax} · começa com {bijuu.furyInitial ?? "?"} · +
                        {bijuu.furyPerAttack ?? "?"} por ataque
                      </span>
                    )}
                    <span className="relative z-10 mt-0.5 inline-flex items-center gap-1.5">
                      Golpe: {bijuu.furyAttack?.name ?? <Pending />}
                    </span>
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
