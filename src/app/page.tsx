import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { IconTile } from "@/components/wiki/icon-tile";
import { Infobox, InfoboxRow } from "@/components/wiki/infobox";
import { OfficialLogo } from "@/components/wiki/official-logo";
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

  const sections = [
    {
      title: "Cartas",
      href: "/cartas/",
      icon: "cartas",
      count: cards.length,
      text: "Personagens com classe, status de 2★ a 6★, jutsus e caminho de melhoria.",
    },
    {
      title: "Equipamentos",
      href: "/equipamentos/",
      icon: "equipamentos",
      count: equipment.length,
      text: "Peças para os 3 slots de cada carta, de 1★ a 6★.",
    },
    {
      title: "Sets de equipamento",
      href: "/equipamentos/sets/",
      icon: "sets",
      count: sets.length,
      text: "Conjuntos de 3 peças de mesma raridade, a partir de 5★, com bônus adicional.",
    },
    {
      title: "Bijuus",
      href: "/bijuus/",
      icon: "bijuus",
      count: bijuus.length,
      text: "Invocações que reforçam a equipe e atacam sozinhas quando a fúria enche.",
    },
    {
      title: "Runas",
      href: "/runas/",
      icon: "runas",
      count: runes.length,
      text: "As 7 runas de atributo, valores por nível e custo de fusão até o nível 10.",
    },
    {
      title: "Itens",
      href: "/itens/",
      icon: "itens",
      count: items.length,
      text: "Materiais de evolução, moedas e consumíveis.",
    },
    {
      title: "Guias",
      href: "/guias/",
      icon: "guias",
      count: guides.length,
      text: "Melhoria de cartas, formação e combate, eventos e códigos.",
    },
  ];

  return (
    <>
      <Topbar items={[]} />
      <div className="grid gap-10 @4xl/main:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          <h1 className="text-2xl @3xl/main:text-3xl">Ninja Return Legends</h1>
          <div className="mt-4 max-w-[68ch] space-y-3 text-md">
            <p>
              <strong className="font-semibold">Ninja Return Legends</strong> é um jogo mobile de cartas com
              tema ninja. O jogador monta uma equipe de cartas de personagem, posiciona as cartas em filas e
              enfrenta batalhas por turnos com jutsus, combos e invocações de bijuus.
            </p>
            <p className="text-muted-foreground">
              Esta é uma wiki não oficial, mantida pela comunidade. Ela cataloga cartas, equipamentos, bijuus,
              runas e itens. Regras ainda não confirmadas aparecem como “a confirmar”, e números provisórios
              trazem o selo “Valores provisórios”.
            </p>
          </div>
        </div>

        <Infobox
          title="Ficha do jogo"
          media={<OfficialLogo size="large" className="mx-auto" />}
          className="self-start"
        >
          <InfoboxRow label="Gênero">Card game de estratégia por turnos</InfoboxRow>
          <InfoboxRow label="Plataforma">Mobile</InfoboxRow>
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

      <Section title="Índice da wiki" id="indice" className="mt-14">
        <ul className="grid gap-x-10 @2xl/main:grid-cols-2 @5xl/main:grid-cols-3">
          {sections.map((section) => (
            <li key={section.href} className="border-b border-border">
              <Link
                href={section.href}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 py-3"
              >
                <IconTile name={section.icon} size="sm" />
                <span className="min-w-0">
                  <span className="block font-semibold group-hover:text-primary">{section.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{section.text}</span>
                </span>
                <span className="pt-0.5 text-sm text-muted-foreground tabular-nums">{section.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-12 grid gap-x-16 @4xl/main:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Section title="Últimas atualizações" id="atualizacoes">
          <ol className="divide-y divide-border">
            {updates.map((update) => (
              <li
                key={update.title}
                className="grid gap-x-6 gap-y-0.5 py-2.5 @xl/main:grid-cols-[7rem_minmax(0,1fr)]"
              >
                <time dateTime={update.date} className="text-sm text-muted-foreground tabular-nums">
                  {formatDate(update.date)}
                </time>
                {update.href ? (
                  <Link href={update.href} className="hover:text-primary hover:underline">
                    {update.title}
                  </Link>
                ) : (
                  <span>{update.title}</span>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <div>
          <Section
            title="Lacunas abertas"
            id="lacunas"
            className="mt-12 @4xl/main:mt-0"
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
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground tabular-nums">{gaps.length}</span> regras do jogo ainda
              precisam de confirmação.
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm marker:text-muted-foreground">
              {gaps.slice(0, 4).map((gap) => (
                <li key={gap.topic}>{gap.topic}</li>
              ))}
            </ul>
          </Section>

          <Section title="Raridade" id="raridade">
            <p className="text-sm text-muted-foreground">
              Cartas e equipamentos vão de 1★ a 6★. Cada raridade tem uma cor fixa em toda a wiki.
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Cores de raridade">
              {STAR_VALUES.map((stars) => (
                <li key={stars}>
                  <RarityBadge stars={stars} />
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </>
  );
}
