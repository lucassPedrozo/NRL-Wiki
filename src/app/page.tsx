import { ArrowRight, Hammer } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Topbar } from "@/components/layout/topbar";
import { SearchTrigger } from "@/components/search/search-trigger";
import { IconTile } from "@/components/wiki/icon-tile";
import { Infobox, InfoboxRow } from "@/components/wiki/infobox";
import { OfficialLogo } from "@/components/wiki/official-logo";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import {
  getBijuus,
  getCards,
  getEquipment,
  getEquipmentSets,
  getGaps,
  getItems,
  getPets,
  getRunes,
  getUpdates,
} from "@/lib/repository";
import { OFFICIAL_SITE, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { STAR_VALUES } from "@/types/wiki";

export const metadata = {
  ...pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
  title: { absolute: SITE_TITLE },
};

const LINEAGE = [
  "Ninja: Battle Legends",
  "Ninja: Mestre Marcial",
  "Shinobi: O Chakra Acorda",
  "Ninja Return Legends",
];

/** Primeiros passos para quem nunca jogou ou acabou de começar. */
const FIRST_STEPS = [
  {
    title: "Conheça as cartas",
    text: "Cada carta é um personagem da sua equipe. Veja a classe, a força e os jutsus de cada uma.",
    href: "/cartas/",
    cta: "Ver cartas",
  },
  {
    title: "Aprenda a evoluir",
    text: "Entenda como uma carta sobe de 2★ até 6★ e o que cada etapa consome.",
    href: "/guias/melhoria-de-cartas/",
    cta: "Ler o guia",
  },
  {
    title: "Monte sua formação",
    text: "Saiba quem vai na frente, quem fica atrás e como jutsus, combos e bijuus funcionam na batalha.",
    href: "/guias/formacao-e-combate/",
    cta: "Ler o guia",
  },
];

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

export default async function HomePage() {
  const [cards, equipment, sets, bijuus, runes, items, pets, updates, gaps] = await Promise.all([
    getCards(),
    getEquipment(),
    getEquipmentSets(),
    getBijuus(),
    getRunes(),
    getItems(),
    getPets(),
    getUpdates(5),
    getGaps(),
  ]);

  const characters = cards.filter((card) => !card.material);

  const sections = [
    {
      title: "Cartas",
      href: "/cartas/",
      icon: "cartas",
      count: characters.length,
      text: "Todos os personagens, com força em cada estrela, jutsus e onde conseguir.",
    },
    {
      title: "Equipamentos",
      href: "/equipamentos/",
      icon: "equipamentos",
      count: equipment.length,
      text: "Armas, armaduras e bandanas: bônus, nomes por estrela e materiais de melhoria.",
    },
    {
      title: "Sets de equipamento",
      href: "/equipamentos/sets/",
      icon: "sets",
      count: sets.length,
      text: "Grupos de 3 peças da mesma raridade. Com as 3 equipadas, a carta ganha o adicional do conjunto.",
    },
    {
      title: "Bijuus",
      href: "/bijuus/",
      icon: "bijuus",
      count: bijuus.length,
      text: "Invocações que fortalecem a equipe e atacam sozinhas quando a fúria enche.",
    },
    {
      title: "Runas",
      href: "/runas/",
      icon: "runas",
      count: runes.length,
      text: "Aumentam um atributo. Veja o valor de cada nível e quanto ouro custa chegar ao 10.",
    },
    {
      title: "Itens",
      href: "/itens/",
      icon: "itens",
      count: items.length,
      text: "Materiais de evolução, moedas, consumíveis e fragmentos: para que servem e como obter.",
    },
    {
      title: "Pets",
      href: "/pets/",
      icon: "pets",
      count: pets.length,
      text: "Pets de batalha com velocidade e origem, e a tabela de promoção.",
    },
  ];

  return (
    <>
      <Topbar items={[]} />

      {/* Herói --------------------------------------------------------------- */}
      <section
        aria-labelledby="titulo"
        className="relative -mx-4 -mt-8 overflow-hidden border-b border-border sm:-mx-6 lg:-mx-8"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/oficial/og-vila.jpg"
          width={1200}
          height={630}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full animate-fade-in object-cover object-[70%_40%]"
        />
        <div aria-hidden className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent"
        />

        <div className="relative px-4 pt-12 pb-14 sm:px-6 lg:px-8 @4xl/main:pt-16 @4xl/main:pb-20">
          <div className="stagger max-w-[40rem]">
            <p className="eyebrow" style={stagger(0)}>
              Wiki da comunidade · não oficial
            </p>
            <h1 id="titulo" className="mt-4" style={stagger(1)}>
              <OfficialLogo size="large" className="h-24 @3xl/main:h-32" />
            </h1>
            <p className="mt-4 max-w-[52ch] text-md leading-relaxed text-muted-foreground" style={stagger(2)}>
              Ninja Return Legends é um jogo de cartas para celular com tema ninja: você monta uma equipe de
              personagens, posiciona cada um na formação e enfrenta batalhas por turnos com jutsus, combos e
              bijuus. Aqui você encontra cada carta, item e regra, em português simples.
            </p>
            <div className="mt-7 max-w-[34rem]" style={stagger(3)}>
              <SearchTrigger />
            </div>
          </div>
        </div>
      </section>

      {/* Primeiros passos ---------------------------------------------------- */}
      <Section
        title="Novo no jogo? Comece por aqui"
        id="comece-aqui"
        description="Três leituras rápidas que explicam o básico. Não é preciso saber nada antes."
      >
        <ol className="grid gap-3 @3xl/main:grid-cols-3">
          {FIRST_STEPS.map((step, index) => (
            <li key={step.href}>
              <Link
                href={step.href}
                className="lift group flex h-full flex-col rounded-xl border border-border bg-card p-5"
              >
                <span className="flex size-8 items-center justify-center rounded-full border border-primary/40 bg-primary-soft font-display text-sm font-semibold text-primary">
                  {index + 1}
                </span>
                <span className="mt-4 font-display text-lg font-semibold">{step.title}</span>
                <span className="mt-1.5 flex-1 text-muted-foreground">{step.text}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {step.cta}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      {/* Índice -------------------------------------------------------------- */}
      <Section
        title="Explore a wiki"
        id="indice"
        description="Cada seção reúne um tipo de conteúdo do jogo. O número mostra quantos verbetes ela tem."
      >
        <ul className="grid gap-3 @2xl/main:grid-cols-2 @5xl/main:grid-cols-3">
          {sections.map((section) => (
            <li key={section.href}>
              <Link
                href={section.href}
                className="lift group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-4"
              >
                <IconTile name={section.icon} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold transition-colors group-hover:text-primary">
                      {section.title}
                    </span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {section.count > 0 ? section.count : "Em desenvolvimento"}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {section.text}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Como ler ------------------------------------------------------------ */}
      <Section
        title="Como ler as páginas"
        id="como-ler"
        description="A wiki usa alguns sinais visuais. Eles significam sempre a mesma coisa."
        action={
          <Link href="/glossario/" className="inline-flex items-center gap-1 text-primary hover:underline">
            Glossário completo
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        }
      >
        <dl className="grid gap-3 @3xl/main:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-4">
            <dt className="flex flex-wrap gap-1.5" aria-label="Raridade">
              {STAR_VALUES.map((stars) => (
                <RarityBadge key={stars} stars={stars} />
              ))}
            </dt>
            <dd className="mt-2.5 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Raridade.</strong> De 1★ (comum) a 6★ (mais
              rara). Cada raridade tem sempre a mesma cor.
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <dt>
              <Pending />
            </dt>
            <dd className="mt-2.5 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Ainda não verificado.</strong> Em vez de
              chutar um número, a wiki marca o espaço. Toque no selo para ver tudo o que falta confirmar.
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <dt>
              <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-dashed border-border-strong px-2.5 text-xs text-muted-foreground">
                <Hammer className="size-3.5" aria-hidden />
                Em desenvolvimento
              </span>
            </dt>
            <dd className="mt-2.5 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Seção ainda não mapeada.</strong> A wiki não
              inventa nomes nem valores: o conteúdo entra quando for confirmado no jogo.
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <dt className="text-sm text-muted-foreground italic">≈ 1.250</dt>
            <dd className="mt-2.5 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Valor aproximado.</strong> Estimado a partir
              de outros dados conhecidos. Aparece em itálico, com o sinal ≈.
            </dd>
          </div>
        </dl>
      </Section>

      {/* Atualizações, lacunas e ficha -------------------------------------- */}
      <div className="mt-14 grid gap-x-12 gap-y-14 @4xl/main:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          <Section title="Últimas atualizações" id="atualizacoes" className="mt-0">
            <ol className="relative space-y-1 border-l border-border pl-5">
              {updates.map((update) => (
                <li key={update.title} className="relative py-2">
                  <span
                    aria-hidden
                    className="absolute top-3.5 -left-[1.3rem] size-2 -translate-x-1/2 rounded-full border-2 border-background bg-border-strong ring-1 ring-border"
                  />
                  <time dateTime={update.date} className="block text-xs text-muted-foreground tabular-nums">
                    {formatDate(update.date)}
                  </time>
                  {update.href ? (
                    <Link href={update.href} className="transition-colors hover:text-primary">
                      {update.title}
                    </Link>
                  ) : (
                    <span>{update.title}</span>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          <Section
            title="O que ainda falta confirmar"
            id="lacunas"
            description={`${gaps.length} regras do jogo ainda não foram verificadas. Se você sabe alguma delas, ela pode ser completada.`}
            action={
              <Link
                href="/a-confirmar/"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                Ver todas
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            }
          >
            <ul className="grid gap-2 @2xl/main:grid-cols-2">
              {gaps.slice(0, 4).map((gap) => (
                <li
                  key={gap.topic}
                  className="flex items-start gap-2.5 rounded-lg border border-dashed border-border-strong px-3.5 py-2.5 text-sm"
                >
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {gap.topic}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Infobox
          title="Ficha do jogo"
          media={<OfficialLogo size="large" className="mx-auto" />}
          className="reveal self-start @4xl/main:sticky @4xl/main:top-20"
        >
          <InfoboxRow label="Gênero">Card game de estratégia por turnos</InfoboxRow>
          <InfoboxRow label="Plataforma">Celular</InfoboxRow>
          <InfoboxRow label="Linhagem">
            <ol className="space-y-0.5">
              {LINEAGE.map((name, index) => (
                <li
                  key={name}
                  className={index === LINEAGE.length - 1 ? "font-medium" : "text-muted-foreground"}
                >
                  {name}
                </li>
              ))}
            </ol>
          </InfoboxRow>
          <InfoboxRow label="Site oficial">
            <a href={OFFICIAL_SITE} rel="noopener noreferrer" className="text-primary hover:underline">
              nrlegend.com
            </a>
          </InfoboxRow>
        </Infobox>
      </div>
    </>
  );
}
