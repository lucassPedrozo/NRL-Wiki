# NRL Wiki

Wiki não oficial, em pt-BR, de **Ninja Return Legends**: cartas, equipamentos, sets, bijuus, runas, itens e guias.

O site é 100% estático: o `next build` gera a pasta `out/` e ela é publicada na Cloudflare no plano gratuito. Não há servidor, banco de dados nem rotas de API. Os dados vêm de duas fontes: o que foi visto no jogo (fichas, Atlas, capturas), escrito à mão em `src/data/*.ts`, e o catálogo extraído do APK, gerado em `src/data/generated/`. O que nenhuma das duas confirma aparece como “a confirmar”.

## Como rodar

Requisitos: Node.js 20.9 ou mais novo (testado com Node 22) e npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                               | O que faz                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                        | Gera o índice de busca e sobe o servidor de desenvolvimento.                                                  |
| `npm run build`                      | Gera o índice de busca, faz o export estático em `out/`, corrige os arquivos de prefetch e conta os arquivos. |
| `npm run preview`                    | Serve a pasta `out/` localmente, como ficará em produção.                                                     |
| `npm run search-index`               | Gera só o `public/search-index.json`.                                                                         |
| `npx tsx scripts/import-extracao.ts` | Regera `src/data/generated/` e as imagens a partir de `extracao/wiki_data/` (ver abaixo).                     |
| `npm run typecheck`                  | Checagem de tipos (`tsc --noEmit`).                                                                           |
| `npm run lint`                       | ESLint (regras do Next + TypeScript).                                                                         |
| `npm run format`                     | Formata o projeto com Prettier.                                                                               |
| `npm run check`                      | Typecheck + lint + verificação de formatação. Rode antes de cada push.                                        |
| `npm run contrast`                   | Valida o contraste WCAG AA de todos os tokens de cor, nos dois temas.                                         |

No fim do build, `scripts/count-output.mjs` mostra quantos arquivos foram gerados. Ele avisa a partir de 10.000 arquivos e falha acima de 20.000 arquivos ou se algum arquivo passar de 25 MiB, que são os limites do plano gratuito da Cloudflare. O build atual gera cerca de 4.600 arquivos.

## Estrutura de pastas

```
src/
  app/
    layout.tsx               layout raiz: fontes, tema, cabeçalho, rodapé
    page.tsx                 início
    not-found.tsx            404 (vira out/404.html)
    sitemap.ts, robots.ts    gerados no build como sitemap.xml e robots.txt
    icon.svg                 favicon
    globals.css              tokens de cor, tipografia e estilos de texto corrido
    (wiki)/                  seções internas (grupo de rotas, sem layout próprio)
      layout.tsx
      cartas/  equipamentos/  equipamentos/sets/  bijuus/  runas/  itens/  pets/  guias/  a-confirmar/
  components/
    app-sidebar.tsx          barra lateral (bloco sidebar-08 do shadcn/ui, variante inset)
    nav-main.tsx             grupo com itens expansíveis (Catálogo)
    nav-projects.tsx         grupo de links simples (Wiki, Guias)
    nav-secondary.tsx        links externos no rodapé da barra lateral
    ui/                      componentes do shadcn/ui (sidebar, sheet, tooltip, breadcrumb, collapsible...) e tabela, kbd, dialog
    layout/                  barra superior (trilha, busca, tema), cabeçalho de página, sumário, rodapé
    wiki/                    infobox, raridade, “a confirmar”, tabelas TanStack, imagem, jutsus
    search/                  busca global (cmdk)
  content/guias/*.mdx        texto dos guias
  data/*.ts                  dados vistos no jogo, escritos à mão (só o repositório lê esta pasta)
  data/generated/*.ts        catálogo extraído do jogo, gerado por scripts/import-extracao.ts (não edite)
  data/conflicts.ts          decisões quando o jogo e o catálogo divergem
  lib/
    repository/              camada de acesso aos dados (assíncrona)
    format.ts, metadata.ts, nav.ts, site.ts, slugify.ts, utils.ts
  types/wiki.ts              modelo de dados
  hooks/use-mobile.ts        detecta telas abaixo de 768px (barra lateral vira gaveta)
  mdx-components.tsx         componentes usados pelo MDX (âncoras dos títulos, <Pending />)
public/
  _headers, _redirects       cache, cabeçalhos de segurança e redirecionamentos na Cloudflare
scripts/                     índice de busca, contagem de arquivos, correção de prefetch, contraste
wrangler.jsonc               configuração do Worker de assets estáticos
```

## Dados extraídos do jogo

`extracao/wiki_data/` traz o catálogo extraído do APK (JSON) e as imagens. `npx tsx scripts/import-extracao.ts` lê esses arquivos e gera `src/data/generated/*.ts` e as imagens WebP em `public/img/` (só as que alguma página mostra). O script não sobrescreve imagens que não criou: as que ele gerou ficam listadas em `scripts/import-extracao.manifest.json`. `extracao/raw/`, `extracao/assets/` e `extracao/ic/` são arquivos brutos e não entram no Git.

`src/lib/repository/merge.ts` junta as duas fontes. O valor visto no jogo tem prioridade e o catálogo completa o que falta. As divergências aparecem em `/a-confirmar/#conflitos`, e as exceções decididas à mão ficam em `src/data/conflicts.ts`. O mapeamento completo está em `docs/mapeamento-extracao.md`.

## Modelo de dados e regras não confirmadas

Os tipos ficam em `src/types/wiki.ts`. Regras do jogo que ainda não foram confirmadas são **campos opcionais** (`element?`, `class?`, `formula?`, `plus?`, `bonus?`, `furyMax?`, `source?`, `dropRate?`). Campo vazio aparece na interface como “a confirmar”, com link para `/a-confirmar/`. Essa página é montada por `getGaps()` a partir dos campos vazios, então ela atualiza sozinha quando o dado é preenchido.

Nunca preencha um campo opcional com um valor estimado. Deixe vazio até a regra ser confirmada.

## Deploy na Cloudflare (plano gratuito)

O repositório no GitHub é conectado à Cloudflare. Push na `main` publica em produção, e as outras branches geram uma URL de preview.

### Opção A: Workers com static assets (recomendada)

1. No painel da Cloudflare, abra **Workers & Pages → Create → Import a repository** e escolha o repositório no GitHub.
2. Configure o build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Non-production branch deploy command:** `npx wrangler versions upload` (gera a URL de preview das outras branches)
   - **Root directory:** a raiz do repositório
3. Em **Settings → Variables and secrets** (variáveis de build), defina:
   - `NODE_VERSION` = `22`
   - `NEXT_PUBLIC_SITE_URL` = URL pública sem barra no final (ex.: `https://wiki.seudominio.com.br`)
4. O `wrangler.jsonc` já aponta para `./out`, com `not_found_handling: "404-page"` (serve o `404.html`) e `html_handling: "auto-trailing-slash"`.
5. Em **Settings → Builds → Branch control**, deixe `main` como branch de produção e ative os builds das outras branches.

### Opção B: Pages

1. **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
2. **Framework preset:** None. **Build command:** `npm run build`. **Build output directory:** `out`.
3. Defina as mesmas variáveis `NODE_VERSION` e `NEXT_PUBLIC_SITE_URL`.
4. A branch de produção é a `main`. As outras branches ganham uma URL `<branch>.<projeto>.pages.dev`.

Nas duas opções, `public/_headers` e `public/_redirects` são copiados para `out/` e aplicados automaticamente.

### Domínio customizado

1. Adicione o domínio à sua conta Cloudflare (os nameservers precisam apontar para a Cloudflare).
2. No projeto, abra **Settings → Domains & Routes → Add → Custom domain** e informe o domínio (ex.: `wiki.seudominio.com.br`). A Cloudflare cria o registro DNS e o certificado.
3. Atualize `NEXT_PUBLIC_SITE_URL` para o novo domínio e faça um novo deploy, para que o sitemap, o robots e as URLs canônicas usem o endereço certo.

### Deploy manual (sem GitHub)

```bash
npm run build
npx wrangler deploy
```

### Curtidas (Worker + D1)

As curtidas das cartas são servidas por `worker/index.ts` em `/api/likes` e guardadas num banco D1. O resto do site continua estático. A Opção B (Pages) não roda o Worker: as curtidas exigem a Opção A.

Configuração inicial (uma vez):

1. `npx wrangler login`
2. `npx wrangler d1 create nrl-wiki-likes` e copie o `database_id` para o `wrangler.jsonc`.
3. `npx wrangler d1 migrations apply nrl-wiki-likes --remote`
4. Gere um valor aleatório (`node -e "console.log(crypto.randomUUID())"`) e grave como segredo: `npx wrangler secret put IP_SALT`. Sem ele, a API recusa curtidas.
5. Faça commit do `wrangler.jsonc` e push na `main`.

Para testar localmente: crie `.dev.vars` com `IP_SALT=qualquer-valor` (o arquivo é ignorado pelo Git), depois `npm run build`, `npx wrangler d1 migrations apply nrl-wiki-likes --local` e `npx wrangler dev`. No `npm run dev` as curtidas aparecem como indisponíveis.

### Build no Windows

Na versão 16.4 do Next, o export estático gera os arquivos de prefetch em pastas aninhadas quando o build roda no Windows, e o navegador recebe 404 ao buscá-los. `scripts/fix-segment-files.mjs` roda depois do build e renomeia esses arquivos para o nome esperado. No Linux, que é onde a Cloudflare faz o build, o script não faz nada. Quando o bug for corrigido no Next, o script pode ser removido.

## Trocar os arquivos de dados por um banco de dados

Nenhuma página importa `src/data`, e a regra `no-restricted-imports` do ESLint impede que isso aconteça. Todo acesso passa por `src/lib/repository/index.ts`, cujas funções já são assíncronas (`getCards(filters)`, `getCardBySlug(slug)`, `getEquipmentSets()`, `getGaps()`, `getSearchEntries()` e outras).

Para migrar:

1. Crie o schema no banco seguindo os tipos de `src/types/wiki.ts`. Campos opcionais continuam podendo ser nulos (= “a confirmar”).
2. Reimplemente as funções do repositório consultando o banco e mantendo as mesmas assinaturas. Converta `null` em `undefined`.
3. Credenciais ficam em variáveis de build na Cloudflare, nunca no código.
4. Apague `src/data/` quando o repositório não ler mais os arquivos.

Como o site é estático, **o banco é lido no build**: cada página é gerada a partir do banco no momento do deploy. Para publicar mudanças de dados, dispare um novo build. Na Cloudflare, crie um **Deploy Hook** em Settings → Builds e chame a URL dele quando o conteúdo mudar. Se no futuro for preciso leitura em tempo real, aí sim será necessário sair do export estático, e essa camada é o único ponto a mudar.

O índice de busca (`scripts/build-search-index.ts`) também usa o repositório, então acompanha a troca sem ajustes.

## Conteúdo

- **Novo verbete:** acrescente o registro em `src/data/*.ts` (ou no banco). A página, o sitemap e a busca são gerados no próximo build.
- **Imagens:** salve o arquivo já otimizado (WebP ou AVIF, no tamanho em que será exibido) em `public/img/...` e preencha o campo `image` com `src`, `width`, `height` e `alt`. Sem imagem, `WikiImage` mostra um placeholder neutro.
- **Assets oficiais:** ficam em `public/img/oficial/` e foram extraídos de [nrlegend.com](https://nrlegend.com/), recortados e redimensionados com sharp. O rodapé credita a origem.

  | Arquivo             | Origem                                    | Uso                                   |
  | ------------------- | ----------------------------------------- | ------------------------------------- |
  | `logo-64.webp`      | `/assets/landing/logo.webp` (sem margens) | cabeçalho (32px de altura, 2x)        |
  | `logo-192.webp`     | `/assets/landing/logo.webp` (sem margens) | ficha do jogo na página inicial       |
  | `batalha-dojo.webp` | `/assets/landing/scene/combat-band.webp`  | figura do guia de formação e combate  |
  | `og-vila.jpg`       | `/assets/landing/scene/village-1920.webp` | imagem de compartilhamento (1200×630) |

  O site oficial também tem retratos de personagens (`/assets/landing/ninjas/*-128.webp`), ícones de classe (`/assets/landing/prof/*.webp`) e mapas de capítulo (`/assets/landing/chapters/*.webp`). Eles ainda não foram baixados porque as cartas da wiki ainda usam nomes provisórios.

- **Novo guia:** crie `src/content/guias/<slug>.mdx`, registre o carregador em `src/lib/repository/guide-content.ts` e os metadados em `src/data/guides.ts`. Use `##`/`###` para os títulos: eles viram o sumário lateral. `<Pending />` marca um dado ainda não confirmado.
- **Atualizações da página inicial:** `src/data/updates.ts`.

## Direção visual

- **Layout:** bloco `sidebar-08` do shadcn/ui (variante inset). No desktop, a barra lateral fica aberta e o botão da barra superior (ou Ctrl/Cmd+B) recolhe; abaixo de 768px ela vira uma gaveta que fecha ao escolher um link.
- **Fontes:** Chakra Petch nos títulos (h1/h2, números de destaque), Geist Sans na interface e nos dados (com números tabulares) e Geist Mono nos códigos. Todas são servidas pelo próprio site via `next/font` (a Chakra Petch é baixada do Google Fonts no build), sem CDN externo em produção.
- **Cor:** tokens no padrão do shadcn/ui (`background`, `foreground`, `primary`, `muted`, `sidebar`...). Tema escuro como padrão e tema claro opcional, com paleta neutra de papel/tinta e um único acento cinábrio. As cores de raridade (1★ a 6★) formam um sistema separado. Os tokens estão em `src/app/globals.css` e são validados por `npm run contrast`.
- **Superfícies:** bordas de 1px, cartões com raio de 10 a 12px e sombra leve (`--shadow-card`); itens clicáveis usam `.lift`, que sobe 2px no hover.
- **Movimento:** animações curtas definidas em `globals.css`: entrada de página (`app/template.tsx` + `.page-enter`), listas em sequência (`.stagger` com `--i`), revelação ao rolar (`.reveal`, só onde há `animation-timeline`), barras de status que crescem, diálogos e popovers com escala. Tudo é desligado com `prefers-reduced-motion`.
- **Explicações:** os termos ficam em `src/lib/glossary.ts`. A página `/glossario/` lista todos, e `<InfoTip term="..." />` mostra a mesma definição em um botão “?” que abre por clique ou toque. Para explicar um termo novo, acrescente-o no glossário e use a chave no `InfoTip`, no `hint` de `Section` ou de `InfoboxRow`.
- **Ícones:** só lucide-react, um por seção, definidos em `src/lib/icons.ts` e reutilizados na barra lateral, nos títulos de página e no índice da página inicial. Nenhum emoji na interface.
