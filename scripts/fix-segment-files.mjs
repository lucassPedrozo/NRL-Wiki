// Corrige os arquivos de prefetch (RSC) do export estático quando o build roda no Windows.
//
// O Next gera o nome do arquivo trocando "/" por "." no caminho do segmento
// (ex.: __next.!KHdpa2kp.cartas.__PAGE__.txt). No Windows o caminho chega com "\" e
// a troca falha, criando pastas aninhadas (__next.!KHdpa2kp/cartas/__PAGE__.txt) que o
// navegador não encontra (404). Este script achata essas pastas para o nome esperado.
// No Linux (build da Cloudflare) não há pastas desse tipo e o script não faz nada.
import { readdir, rename, rm } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
let fixed = 0;

async function filesIn(dir, prefix = []) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const parts = [...prefix, entry.name];
    if (entry.isDirectory()) result.push(...(await filesIn(path.join(dir, entry.name), parts)));
    else result.push(parts);
  }
  return result;
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const parts of await filesIn(full)) {
        await rename(path.join(full, ...parts), path.join(dir, [entry.name, ...parts].join(".")));
        fixed++;
      }
      await rm(full, { recursive: true });
    } else {
      await walk(full);
    }
  }
}

await walk(OUT);
if (fixed)
  console.log(`Prefetch: ${fixed} arquivos de segmento renomeados (correção para build no Windows).`);
