# Prompt: atualizar a wiki com os dados extraídos do APK

Copie tudo abaixo da linha para a nova sessão, aberta na pasta `C:\Users\Lucas\Desktop\NRL-Wiki`.

---

Quero substituir os dados provisórios da NRL Wiki pelos dados reais extraídos do jogo Ninja Return Legends. Trabalhe neste repositório (`C:\Users\Lucas\Desktop\NRL-Wiki`), no branch `dados/extracao-apk`.

## Contexto do projeto

- Site Next.js 100% estático (`next build` gera `out/`, publicado na Cloudflare, plano gratuito). Leia o `README.md` e o `AGENTS.md` antes de começar. O `AGENTS.md` avisa que esta versão do Next tem mudanças: consulte `node_modules/next/dist/docs/` antes de mexer em código do Next.
- Os dados da wiki ficam em `src/data/*.ts` (cards, cards-atlas, equipment, items, runes, bijuus, progression...), com os tipos em `src/types/`. Hoje quase tudo é provisório (`mock: true`, selo "Valores provisórios"). Campos opcionais vazios aparecem como "a confirmar" e entram na página `/a-confirmar/`.
- As imagens do site ficam em `public/img/` (`cartas/` em `.webp`, nomes `slug-estrela.webp`, como `choji-5.webp`; `oficial/`).
- Limites da Cloudflare, conferidos por `scripts/count-output.mjs` no build: no máximo 20.000 arquivos no total e 25 MiB por arquivo. Hoje o build gera cerca de 310 arquivos.
- O último commit se chama "dados sem invenções". Regra do projeto: **nunca inventar valores**. O que não estiver nos dados extraídos continua "a confirmar".

## Fonte dos dados (somente leitura)

Tudo está em `extracao/`. Leia primeiro o `extracao/LEIAME.md`.

| Arquivo | O que é |
|---|---|
| `extracao/wiki_data/json/characters.json` | 207 personagens (cartas): id, nome, estrelas base e máxima, elemento (`Element_Attack`, `Element_Balance`, `Element_Cure`, `Element_Defense`, `Element_Hibrido`), origem (`path`), atributos (attack, defense, hp, speed, armor, armorBreak, criticalChance, criticalDamage, durabilityChance, evasionChance, precisionChance, cured), equipamento inicial (ids), códigos das skills (basic1, basic2, special), valores, `suitBonus` |
| `extracao/wiki_data/json/equipments.json` | 14 equipamentos: tipo (Weapon/Armor/Bandana), estrela base, bônus, `upgrades` (materiais por estrela, com `itemId` e quantidade) |
| `extracao/wiki_data/json/bag_items.json` | 429 itens, incluindo as 70 runas (`isRune: true`) e 88 fragmentos (tag `Frag`, com o mesmo nome do personagem). Tem descrição, `path` (como obter), valores e síntese |
| `extracao/wiki_data/json/bijuus.json` | 10 bijuus: atributos, fúria, skill (`attackSkillId`), nível máximo |
| `extracao/wiki_data/json/pets.json` | 19 pets de batalha: descrição e velocidade |
| `extracao/wiki_data/json/pets_promote_config.json` | Regras de promoção de pets (níveis, custos, bônus) |
| `extracao/wiki_data/json/textos_pt.json` | Nome e descrição em português de 107 skills, indexados pelo código da skill |
| `extracao/wiki_data/csv/` | Os mesmos dados em tabela |
| `extracao/wiki_data/imagens/` | PNGs já ligados a cada id: personagens (arte e rosto por estrela, ícones de skill), itens (`faceItem`), equipamentos (arte e ícone por estrela), bijuus (arte de guilda, só 5), Meu Pet (4 retratos) |
| `extracao/wiki_data/imagens/mapa_imagens.csv` | Tabela id → arquivo de imagem → variação |

Existe também um cofre do Obsidian com uma nota por entrada, tudo ligado, em `C:\Users\Lucas\Desktop\Projetos Desenvolvimento\NRL Wiki`. Ele serve para consulta; os JSON são a fonte de verdade. A nota `Pendências.md` lista o que falta.

Não use nem versione `extracao/raw/`, `extracao/assets/` e `extracao/ic/`: são arquivos brutos e estão no `.gitignore`.

## Limitações conhecidas dos dados (não tente "corrigir" inventando)

- As descrições de skills têm campos como `{damage}`, `{heal}` e `{rounds}`. O jogo calcula esses números durante a partida e eles não puderam ser extraídos. Mostre o texto com esses campos marcados como "a confirmar".
- Nove códigos de skill usados por personagens não têm texto em português.
- Sem imagem: os 19 pets de batalha, 5 bijuus (Shukaku, Saiken, Gyuki, Kurama, Juubi), 10 itens e o equipamento 5 (Kunai).
- Os stats dos personagens são os **valores base** do catálogo. Não há tabela de crescimento por nível ou estrela.
- Alguns personagens têm o mesmo nome com ids diferentes (Hidan, Sasori, Konan, Pain, Zetsu). Trate como entradas diferentes e diferencie no slug ou no título.

## O que fazer

1. **Mapear antes de mexer.** Leia `src/types/` e `src/data/` e escreva um mapeamento campo a campo entre o modelo da wiki e os JSON. Exemplos: `stats.attack` → `ataque`, `hp` → `vida`, `defense` → `defesa`, `speed` → `velocidade`; elemento; origem; skills → `Jutsu` com tipo `comum`/`ativa`. Liste:
   - atributos do jogo que o modelo atual não tem (armadura, quebra de armadura, crítico, durabilidade, evasão, precisão, cura) e proponha como estender os tipos;
   - entradas que existem na wiki e não aparecem nos dados extraídos, e o contrário;
   - valores da wiki que divergem dos extraídos.

   Me mostre esse mapeamento e espere minha aprovação antes de alterar os tipos ou apagar qualquer entrada existente.
2. **Atualizar por catálogo, um commit por etapa:** cartas/personagens, equipamentos (com a tabela de melhorias ligada aos itens), itens, runas, bijuus, pets, progressão/promoção. Para cada valor vindo da extração, tire o `mock: true` daquela entrada. O que não foi extraído continua "a confirmar".
3. **Imagens:**
   - Converta os PNG de `extracao/wiki_data/imagens/` para `.webp`, seguindo o padrão de nome e de pastas de `public/img/` (por exemplo `cartas/<slug>-<estrela>.webp`).
   - Use só as imagens que alguma página realmente mostra, para não estourar o limite de arquivos.
   - Preencha `width`, `height` e `alt` de cada `ImageAsset`.
   - Não substitua as imagens que já existem em `public/img/` sem me mostrar a diferença.
4. **Verificar:**
   - Rode `npm run check` e `npm run build`. O build precisa passar e o `count-output` deve ficar bem abaixo de 10.000 arquivos.
   - Suba `npm run preview` e confira algumas páginas: uma carta com várias estrelas, um equipamento com melhorias, uma runa, uma bijuu e a página `/a-confirmar/`.
5. **Relatório final:**
   - o que foi atualizado, por catálogo, com números;
   - o que continua "a confirmar" e por quê;
   - conflitos que encontrou entre a wiki antiga e os dados extraídos e como resolveu cada um;
   - mudanças de tipos e de componentes.

## Regras

- Não invente valores, nomes ou descrições. Na dúvida, "a confirmar".
- Não apague conteúdo escrito à mão (guias, dicas, glossário) sem perguntar.
- Não faça push nem abra PR sem eu pedir.
- Prefira um script reproduzível em `scripts/` (por exemplo `scripts/import-extracao.ts`) que gere os arquivos de `src/data/` a partir dos JSON, em vez de editar milhares de linhas à mão, para que eu possa repetir a importação depois de cada atualização do jogo.
