/**
 * Corpo dos guias em MDX (src/content/guias). Separado do índice do repositório porque
 * depende do bundler para compilar MDX e do sistema de arquivos para montar o sumário.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import { slugify } from "@/lib/slugify";
import type { TocEntry } from "@/types/wiki";

type MdxModule = { default: ComponentType };

const loaders: Record<string, () => Promise<MdxModule>> = {
  "melhoria-de-cartas": () => import("@/content/guias/melhoria-de-cartas.mdx"),
  "formacao-e-combate": () => import("@/content/guias/formacao-e-combate.mdx"),
  eventos: () => import("@/content/guias/eventos.mdx"),
  codigos: () => import("@/content/guias/codigos.mdx"),
};

export async function getGuideBody(slug: string): Promise<ComponentType | undefined> {
  const load = loaders[slug];
  return load ? (await load()).default : undefined;
}

/** Sumário a partir dos títulos `##` e `###` do arquivo MDX. */
export async function getGuideToc(slug: string): Promise<TocEntry[]> {
  const file = path.join(process.cwd(), "src", "content", "guias", `${slug}.mdx`);
  const source = await readFile(file, "utf8");
  return [...source.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((match) => {
    const title = (match[2] ?? "").trim();
    return { id: slugify(title), title, level: match[1] === "##" ? 2 : 3 };
  });
}
