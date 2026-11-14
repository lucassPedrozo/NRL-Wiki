import { ArrowRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Topbar } from "@/components/layout/topbar";
import { SearchTrigger } from "@/components/search/search-trigger";
import { ClassBadge } from "@/components/wiki/class-badge";
import { IconTile } from "@/components/wiki/icon-tile";
import { InfoTip } from "@/components/wiki/info-tip";
import { Infobox, InfoboxRow } from "@/components/wiki/infobox";
import { OfficialLogo } from "@/components/wiki/official-logo";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { SectionIcon } from "@/components/wiki/section-icon";
import { formatDate, formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import {
  getBijuus,
  getCards,
  getEquipment,
  getEquipmentSets,
  getGaps,
  getGuides,
  getItems,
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

const QUICK_LINKS = [
  { title: "Cartas", href: "/cartas/", icon: "cartas" },
  { title: "Evoluir cartas", href: "/guias/melhoria-de-cartas/", icon: "melhoria-de-cartas" },
  { title: "Códigos", href: "/guias/codigos/", icon: "codigos" },
  { title: "Glossário", href: "/glossario/", icon: "glossario" },
];

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

export default async function HomePage() {
  const [cards, equipment, sets, bijuus, runes, items, guides, updates, gaps] = await Promise.all([
    getCards(),
    getEquipment(),
    getEquipmentSets(),
    getBijuus(),
    getRunes(),
    getItems(),
    getGuides(),
    getUpdates(5),
    getGaps(),
  ]);

  // Cartas que dá para conseguir hoje, comparadas em 6★ pela soma de Ataque + HP.
  const featured = cards
    .filter((card) => !card.material && !card.unobtainable)
    .flatMap((card) => {
      const top = card.levels.find((level) => level.stars === 6);
      return top?.image ? [{ card, top, total: top.ataque + top.vida }] : [];
    })
    .sort((a, b) => b.total - a.total)
    .slice(0, 6);
  const fan = featured.slice(0, 3);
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
      text: "Peças que deixam suas cartas mais fortes. Cada carta usa até 3.",
    },
    {
      title: "Sets de equipamento",
      href: "/equipamentos/sets/",
      icon: "sets",
      count: sets.length,
      text: "Grupos de 3 peças que, juntas, dão um bônus extra a partir de 5★.",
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
      text: "Materiais de evolução, moedas e consumíveis: para que servem e como obter.",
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

        <div className="relative grid items-center gap-10 px-4 pt-12 pb-14 sm:px-6 lg:px-8 @4xl/main:grid-cols-[minmax(0,1fr)_20rem] @4xl/main:pt-16 @4xl/main:pb-20">
          <div className="stagger max-w-[40rem]">
            <p className="eyebrow" style={stagger(0)}>
              Wiki da comunidade · não oficial
            </p>
            <h1
              id="titulo"
              className="mt-3 text-3xl leading-[1.05] @3xl/main:text-[2.75rem]"
              style={stagger(1)}
            >
              Ninja Return Legends,
              <span className="block text-primary">explicado do começo ao fim.</span>
            </h1>
            <p className="mt-4 max-w-[52ch] text-md leading-relaxed text-muted-foreground" style={stagger(2)}>
              Ninja Return Legends é um jogo de cartas para celular com tema ninja: você monta uma equipe de
              personagens, posiciona cada um na formação e enfrenta batalhas por turnos com jutsus, combos e
              bijuus. Aqui você encontra cada carta, item e regra, em português simples.
            </p>
            <div className="mt-7 max-w-[34rem]" style={stagger(3)}>
              <SearchTrigger />
            </div>
            <ul className="mt-4 flex flex-wrap gap-2" style={stagger(4)} aria-label="Atalhos">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <SectionIcon name={link.icon} className="size-3.5" />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Três cartas em leque; abrem um pouco no hover. */}
          {fan.length === 3 && (
            <div className="group/fan relative mx-auto hidden h-72 w-72 @4xl/main:block" aria-hidden>
              {fan.map(({ card, top }, index) => {
                const pose = [
                  "-rotate-10 -translate-x-20 translate-y-4 group-hover/fan:-rotate-14 group-hover/fan:-translate-x-28",
                  "z-10 -translate-y-2 group-hover/fan:-translate-y-5",
                  "rotate-10 translate-x-20 translate-y-4 group-hover/fan:rotate-14 group-hover/fan:translate-x-28",
                ][index];
                return (
                  <div
                    key={card.slug}
                    className="absolute inset-x-0 top-0 mx-auto w-44 animate-fade-up"
                    style={{ animationDelay: `${200 + index * 90}ms` }}
                  >
                    <div
                      className={`overflow-hidden rounded-xl border border-r6/60 bg-card shadow-[var(--shadow-lift)] transition-transform duration-500 ease-(--ease-out) ${pose}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={top.image!.src}
                        width={top.image!.width}
                        height={top.image!.height}
                        alt=""
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Números da wiki ----------------------------------------------------- */}
      <dl className="stagger mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border @2xl/main:grid-cols-4">
        {[
          { label: "cartas catalogadas", value: characters.length },
          { label: "equipamentos", value: equipment.length },
          { label: "runas", value: runes.length },
          { label: "guias", value: guides.length },
        ].map((stat, index) => (
          <div key={stat.label} className="flex flex-col-reverse bg-card px-5 py-4" style={stagger(index)}>
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="font-display text-2xl font-semibold tabular-nums">{formatNumber(stat.value)}</dd>
          </div>
        ))}
      </dl>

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
                    <span className="text-sm text-muted-foreground tabular-nums">{section.count}</span>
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

      {/* Cartas em destaque -------------------------------------------------- */}
      {featured.length > 0 && (
        <Section
          title="Destaques em 6★"
          id="destaques"
          description={
            <span className="inline-flex flex-wrap items-center gap-1">
              Entre as cartas que dá para conseguir hoje, ordenadas pela soma de Ataque + HP.
              <InfoTip term="ataque-hp" />
            </span>
          }
          action={
            <Link href="/cartas/" className="inline-flex items-center gap-1 text-primary hover:underline">
              Ver todas
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          }
        >
          <ol className="grid grid-cols-2 gap-3 @2xl/main:grid-cols-3 @5xl/main:grid-cols-6">
            {featured.map(({ card, top }, index) => (
              <li key={card.slug}>
                <Link
                  href={`/cartas/${card.slug}/`}
                  className="lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
                >
                  <span className="relative block overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={top.image!.src}
                      width={top.image!.width}
                      height={top.image!.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="zoom-img aspect-[4/5] w-full object-cover"
                    />
                    <span className="absolute top-2 left-2 flex size-6 items-center justify-center rounded-full bg-background/85 font-display text-xs font-semibold backdrop-blur">
                      {index + 1}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5 p-3">
                    <span className="truncate font-semibold transition-colors group-hover:text-primary">
                      {card.name}
                    </span>
                    <ClassBadge value={card.class} className="text-xs text-muted-foreground" />
                    <span className="mt-auto pt-1 text-xs text-muted-foreground tabular-nums">
                      <span className="text-stat-attack">{formatNumber(top.ataque)}</span> ataque ·{" "}
                      <span className="text-stat-hp">{formatNumber(top.vida)}</span> HP
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
      )}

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
                <FlaskConical className="size-3.5" aria-hidden />
                Valores provisórios
              </span>
            </dt>
            <dd className="mt-2.5 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Números de exemplo.</strong> A página existe,
              mas os valores ainda não foram conferidos no jogo. Use só como referência.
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
