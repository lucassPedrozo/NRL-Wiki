/** Campos que o jogo calcula durante a partida, como {damage} e {rounds}. */
const PLACEHOLDER = /\{(\w+)\}/g;

export function hasPlaceholders(text: string | undefined) {
  return !!text && /\{\w+\}/.test(text);
}

/** Separa o texto em trechos literais e nomes de campos calculados na partida. */
export function splitPlaceholders(text: string): { text?: string; field?: string }[] {
  const parts: { text?: string; field?: string }[] = [];
  let last = 0;
  for (const match of text.matchAll(PLACEHOLDER)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ field: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
