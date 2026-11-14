/**
 * Worker da wiki: entrega o site estático (pasta out/) e responde à API de curtidas.
 *
 * Curtidas são anônimas. Cada navegador recebe um identificador aleatório num cookie HttpOnly
 * e pode curtir cada carta uma vez. Para conter abuso (aba anônima, cookies apagados), há um
 * limite por IP: o IP nunca é gravado, só um hash dele com sal.
 *
 * Rotas:
 *   GET    /api/likes        → { counts: { [slug]: n }, liked: slug[] }
 *   POST   /api/likes/:slug  → curte   → { slug, count, liked: true }
 *   DELETE /api/likes/:slug  → descurte → { slug, count, liked: false }
 */

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /**
   * Sal do hash de IP. Definido com `wrangler secret put IP_SALT`. Sem ele, a API recusa curtidas:
   * um sal conhecido (o código é público) permitiria recuperar os IPs a partir dos hashes.
   */
  IP_SALT?: string;
}

const VOTER_COOKIE = "nrl_voter";
const SLUG = /^[a-z0-9-]{1,80}$/;
/** Curtidas aceitas por IP em uma janela de 10 minutos, somando todas as cartas. */
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_WINDOW_LIMIT = 40;
/** Curtidas de uma mesma carta vindas do mesmo IP (casas e redes compartilham IP). */
const IP_PER_CARD_LIMIT = 5;

const json = (body: unknown, init: ResponseInit = {}, cookie?: string) => {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  if (cookie) headers.append("Set-Cookie", cookie);
  return new Response(JSON.stringify(body), { ...init, headers });
};

const error = (status: number, message: string) => json({ error: message }, { status });

function readVoter(request: Request): string | undefined {
  const cookies = request.headers.get("Cookie") ?? "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${VOTER_COOKIE}=([0-9a-f-]{36})`));
  return match?.[1];
}

const voterCookie = (id: string) =>
  `${VOTER_COOKIE}=${id}; Path=/api; Max-Age=63072000; HttpOnly; Secure; SameSite=Lax`;

async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** A carta existe se a página dela foi gerada no build. O resultado fica em memória. */
const knownSlugs = new Map<string, boolean>();
async function cardExists(env: Env, url: URL, slug: string) {
  const cached = knownSlugs.get(slug);
  if (cached !== undefined) return cached;
  const response = await env.ASSETS.fetch(new URL(`/cartas/${slug}/`, url.origin), { method: "HEAD" });
  const exists = response.ok;
  knownSlugs.set(slug, exists);
  return exists;
}

async function countFor(env: Env, slug: string) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM likes WHERE card_slug = ?")
    .bind(slug)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

async function handleApi(request: Request, env: Env, url: URL): Promise<Response> {
  const voter = readVoter(request);

  if (url.pathname === "/api/likes" && request.method === "GET") {
    const id = voter ?? crypto.randomUUID();
    const [counts, liked] = await env.DB.batch<{ card_slug: string; n?: number }>([
      env.DB.prepare("SELECT card_slug, COUNT(*) AS n FROM likes GROUP BY card_slug"),
      env.DB.prepare("SELECT card_slug FROM likes WHERE voter = ?").bind(id),
    ]);
    return json(
      {
        counts: Object.fromEntries((counts?.results ?? []).map((row) => [row.card_slug, row.n ?? 0])),
        liked: (liked?.results ?? []).map((row) => row.card_slug),
      },
      {},
      voter ? undefined : voterCookie(id),
    );
  }

  const match = url.pathname.match(/^\/api\/likes\/([^/]+)\/?$/);
  if (!match) return error(404, "Rota não encontrada.");
  if (request.method !== "POST" && request.method !== "DELETE") return error(405, "Método não permitido.");

  // Só aceita escrita vinda do próprio site.
  const origin = request.headers.get("Origin");
  if (!origin || new URL(origin).host !== url.host) return error(403, "Origem não permitida.");
  if (!voter) return error(400, "Abra a página da carta antes de curtir.");

  const slug = decodeURIComponent(match[1]!);
  if (!SLUG.test(slug) || !(await cardExists(env, url, slug))) return error(404, "Carta não encontrada.");

  if (request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM likes WHERE card_slug = ? AND voter = ?").bind(slug, voter).run();
    return json({ slug, count: await countFor(env, slug), liked: false });
  }

  if (!env.IP_SALT) {
    console.error("IP_SALT não definido: rode `npx wrangler secret put IP_SALT`.");
    return error(503, "Curtidas temporariamente indisponíveis.");
  }
  const ip = request.headers.get("CF-Connecting-IP") ?? "local";
  const ipHash = await sha256(`${env.IP_SALT}:${ip}`);
  const now = Date.now();
  const limits = await env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM likes WHERE ip_hash = ?1 AND created_at > ?2) AS recent,
       (SELECT COUNT(*) FROM likes WHERE ip_hash = ?1 AND card_slug = ?3) AS same_card`,
  )
    .bind(ipHash, now - IP_WINDOW_MS, slug)
    .first<{ recent: number; same_card: number }>();
  if ((limits?.recent ?? 0) >= IP_WINDOW_LIMIT || (limits?.same_card ?? 0) >= IP_PER_CARD_LIMIT) {
    return error(429, "Muitas curtidas seguidas. Tente de novo mais tarde.");
  }

  await env.DB.prepare(
    "INSERT OR IGNORE INTO likes (card_slug, voter, ip_hash, created_at) VALUES (?, ?, ?, ?)",
  )
    .bind(slug, voter, ipHash, now)
    .run();
  return json({ slug, count: await countFor(env, slug), liked: true });
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(request, env, url);
      } catch (cause) {
        console.error(cause);
        return error(500, "Erro ao acessar as curtidas.");
      }
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
