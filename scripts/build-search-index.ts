// Gera public/search-index.json, o índice estático usado pela busca global (Ctrl/Cmd+K).
// Lê os dados pela camada de repositório, como as páginas.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getSearchEntries } from "../src/lib/repository";

const entries = await getSearchEntries();
const target = path.join(process.cwd(), "public", "search-index.json");
await mkdir(path.dirname(target), { recursive: true });
await writeFile(target, JSON.stringify(entries));
console.log(`Índice de busca: ${entries.length} entradas em public/search-index.json`);
