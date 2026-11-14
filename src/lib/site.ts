export const SITE_NAME = "NRL Wiki";
export const SITE_TITLE = "Ninja Return Legends Wiki";
export const SITE_DESCRIPTION =
  "Wiki não oficial de Ninja Return Legends: cartas, equipamentos, sets, bijuus, runas, itens e guias.";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nrl-wiki.pedrozo.dev.br").replace(/\/$/, "");
export const OFFICIAL_SITE = "https://nrlegend.com/";
/** Portfólio de quem desenvolve a wiki. */
export const AUTHOR = { name: "Lucas", url: "https://lucas.pedrozo.dev.br/" };

/** Imagem de compartilhamento: cena da vila do site oficial, recortada em 1200×630. */
export const OG_IMAGE = {
  url: "/img/oficial/og-vila.jpg",
  width: 1200,
  height: 630,
  alt: "Vila ninja com o monte dos rostos ao fundo, do site oficial de Ninja Return Legends.",
};
