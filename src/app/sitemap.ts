import type { MetadataRoute } from "next";
import {
  getBijuus,
  getCards,
  getEquipment,
  getEquipmentSets,
  getGuides,
  getItems,
  getPets,
  getRunes,
} from "@/lib/repository";
import { SITE_URL } from "@/lib/site";

// Gerado no build como out/sitemap.xml.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cards, equipment, sets, bijuus, runes, items, pets, guides] = await Promise.all([
    getCards(),
    getEquipment(),
    getEquipmentSets(),
    getBijuus(),
    getRunes(),
    getItems(),
    getPets(),
    getGuides(),
  ]);

  const entry = (path: string, lastModified?: string) => ({
    url: `${SITE_URL}${path}`,
    ...(lastModified && { lastModified }),
  });

  return [
    entry("/"),
    entry("/cartas/"),
    entry("/equipamentos/"),
    entry("/equipamentos/sets/"),
    entry("/bijuus/"),
    entry("/runas/"),
    entry("/itens/"),
    entry("/pets/"),
    entry("/guias/"),
    entry("/a-confirmar/"),
    entry("/glossario/"),
    ...cards.map((c) => entry(`/cartas/${c.slug}/`, c.updatedAt)),
    ...equipment.map((e) => entry(`/equipamentos/${e.slug}/`, e.updatedAt)),
    ...sets.map((s) => entry(`/equipamentos/sets/${s.slug}/`, s.updatedAt)),
    ...bijuus.map((b) => entry(`/bijuus/${b.slug}/`, b.updatedAt)),
    ...runes.map((r) => entry(`/runas/${r.slug}/`, r.updatedAt)),
    ...items.map((i) => entry(`/itens/${i.slug}/`, i.updatedAt)),
    ...pets.map((p) => entry(`/pets/${p.slug}/`, p.updatedAt)),
    ...guides.map((g) => entry(`/guias/${g.slug}/`, g.updatedAt)),
  ];
}
