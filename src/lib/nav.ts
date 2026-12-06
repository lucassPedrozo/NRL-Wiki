import type { IconKey } from "@/lib/icons";
import { getBijuus, getEquipmentSets, getGuides, getRunes } from "@/lib/repository";
import { AUTHOR, OFFICIAL_SITE } from "@/lib/site";

export interface NavLink {
  title: string;
  href: string;
  icon: IconKey;
  /** Subitens mostrados ao expandir o item na barra lateral. */
  items?: { title: string; href: string }[];
}

export interface NavData {
  catalog: NavLink[];
  guides: NavLink[];
  wiki: NavLink[];
  external: NavLink[];
}

/** Estrutura da barra lateral, montada no build a partir da camada de repositório. */
export async function getNavData(): Promise<NavData> {
  const [sets, bijuus, runes, guides] = await Promise.all([
    getEquipmentSets(),
    getBijuus(),
    getRunes(),
    getGuides(),
  ]);

  return {
    catalog: [
      {
        title: "Cartas",
        href: "/cartas/",
        icon: "cartas",
        items: [
          { title: "Todas as cartas", href: "/cartas/" },
          { title: "Comparar cartas", href: "/cartas/comparar/" },
        ],
      },
      {
        title: "Equipamentos",
        href: "/equipamentos/",
        icon: "equipamentos",
        items: [
          { title: "Todos os equipamentos", href: "/equipamentos/" },
          { title: "Sets de equipamento", href: "/equipamentos/sets/" },
          ...sets.map((set) => ({ title: set.name, href: `/equipamentos/sets/${set.slug}/` })),
        ],
      },
      {
        title: "Bijuus",
        href: "/bijuus/",
        icon: "bijuus",
        items: bijuus.map((bijuu) => ({ title: bijuu.name, href: `/bijuus/${bijuu.slug}/` })),
      },
      {
        title: "Runas",
        href: "/runas/",
        icon: "runas",
        items: runes.map((rune) => ({ title: rune.name, href: `/runas/${rune.slug}/` })),
      },
      // Com centenas de itens, a barra lateral leva só à lista (a busca acha cada item).
      { title: "Itens", href: "/itens/", icon: "itens" },
      {
        title: "Pets",
        href: "/pets/",
        icon: "pets",
        items: [
          { title: "Todos os pets", href: "/pets/" },
          { title: "Promoção", href: "/pets/#promocao" },
        ],
      },
    ],
    guides: guides.map((guide) => ({
      title: guide.title,
      href: `/guias/${guide.slug}/`,
      icon: guide.slug as IconKey,
    })),
    wiki: [
      { title: "Início", href: "/", icon: "inicio" },
      { title: "Todos os guias", href: "/guias/", icon: "guias" },
      { title: "Glossário", href: "/glossario/", icon: "glossario" },
      { title: "A confirmar", href: "/a-confirmar/", icon: "a-confirmar" },
    ],
    external: [
      { title: `Desenvolvido por ${AUTHOR.name}`, href: AUTHOR.url, icon: "autor" },
      { title: "Site oficial", href: OFFICIAL_SITE, icon: "externo" },
    ],
  };
}
