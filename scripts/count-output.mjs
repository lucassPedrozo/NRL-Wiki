// Conta os arquivos de out/ e confere os limites do plano gratuito da Cloudflare:
// 20.000 arquivos por versão e 25 MiB por arquivo. Avisa a partir de 10.000 arquivos.
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const WARN_FILES = 10_000;
const MAX_FILES = 20_000;
const MAX_BYTES = 25 * 1024 * 1024;

let count = 0;
let total = 0;
const oversized = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }
    const { size } = await stat(full);
    count++;
    total += size;
    if (size > MAX_BYTES) oversized.push(`${path.relative(OUT, full)} (${(size / 1048576).toFixed(1)} MiB)`);
  }
}

await walk(OUT);
console.log(`\nout/: ${count} arquivos, ${(total / 1048576).toFixed(2)} MiB no total.`);

if (oversized.length) {
  console.error(`Arquivos acima de 25 MiB (limite da Cloudflare):\n  ${oversized.join("\n  ")}`);
  process.exit(1);
}
if (count > MAX_FILES) {
  console.error(`Acima do limite de ${MAX_FILES} arquivos por versão.`);
  process.exit(1);
}
if (count > WARN_FILES) {
  console.warn(`Atenção: mais de ${WARN_FILES} arquivos. O limite do plano gratuito é ${MAX_FILES}.`);
}
