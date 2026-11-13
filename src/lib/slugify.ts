/** Gera âncoras estáveis a partir de títulos em pt-BR ("Formação e combate" → "formacao-e-combate"). */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
