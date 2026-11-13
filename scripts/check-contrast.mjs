// Valida o contraste WCAG dos tokens de cor definidos em src/app/globals.css.
// Texto normal exige 4,5:1; bordas e elementos gráficos exigem 3:1.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function readBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const pairs = [
  ["foreground", "background", 4.5],
  ["foreground", "card", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary", "background", 4.5],
  ["primary", "card", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["foreground", "primary-soft", 4.5],
  ["foreground", "accent", 4.5],
  ["sidebar-foreground", "sidebar", 4.5],
  ["sidebar-accent-foreground", "sidebar-accent", 4.5],
  ["sidebar-primary", "sidebar", 4.5],
  ["input", "background", 3],
  ["input", "card", 3],
  ...[1, 2, 3, 4, 5, 6].flatMap((n) => [
    [`rarity-${n}`, "background", 4.5],
    [`rarity-${n}`, "card", 4.5],
  ]),
];

let failed = 0;
for (const [theme, selector] of [
  ["claro", ":root"],
  ["escuro", ".dark"],
]) {
  const tokens = readBlock(selector);
  console.log(`\nTema ${theme}`);
  for (const [fg, bg, min] of pairs) {
    const value = ratio(tokens[fg], tokens[bg]);
    const ok = value >= min;
    if (!ok) failed++;
    console.log(
      `${ok ? "ok  " : "FALHA"} ${fg.padEnd(26)} sobre ${bg.padEnd(14)} ${value.toFixed(2)}:1 (mín. ${min})`,
    );
  }
}

if (failed) {
  console.error(`\n${failed} par(es) abaixo do mínimo.`);
  process.exit(1);
}
