# Mapeamento: dados extraídos do APK → modelo da wiki

Escrito antes de qualquer alteração em `src/`. Nada foi mudado ainda. Fonte: `extracao/wiki_data/json/` comparado com o que `src/data/*.ts` exporta hoje (159 cartas, 7 runas, 2 itens, 0 equipamentos, 0 bijuus).

> Observação: o README fala em `mock: true` e no selo "Valores provisórios", mas esse campo não existe mais no código (o commit "dados sem invenções" já o tirou). Os dados atuais das cartas **não são provisórios**: foram transcritos das gravações do Atlas do jogo (status por estrela no nível 1, textos dos jutsus com porcentagens). Isso muda a estratégia: a extração **complementa** a wiki, não a substitui por inteiro.

---

## 1. Cartas (`characters.json` → `Card`)

| Wiki (`Card`)               | Extração                                          | Regra                                                                                                                                 |
| --------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`                      | `name`                                            | `slugify(name)`. Nos nomes repetidos, o slug da carta jogável fica como está e o chefe não entra (ver §1.3).                          |
| `name`                      | `name`                                            | igual                                                                                                                                 |
| — (novo) `gameId`           | `id`                                              | para religar a cada importação                                                                                                        |
| `stars`                     | `baseStar`                                        | número                                                                                                                                |
| `maxStars` + novo `maxPlus` | `maxStars` (`6`, `"4.2"`, `"3.1"`, `"2.1"`)       | `"4.2"` → `maxStars: 4, maxPlus: 2` (4★+2)                                                                                            |
| `class`                     | `elementType`                                     | `Element_Attack`→Ataque, `Element_Defense`→Defesa, `Element_Cure`→Cura, `Element_Balance`→Equilíbrio, `Element_Hibrido`→Híbrido       |
| `obtainedFrom`              | `path`                                            | texto do jogo; vazio/ausente → "a confirmar"                                                                                          |
| `levels[].ataque/vida`      | —                                                 | **não existe na extração** (ver §1.2)                                                                                                 |
| — (novo) `baseStats`        | `stats.*`                                         | ver §1.1                                                                                                                              |
| `jutsus[0]` (`comum`)       | `skills.basic1` → `textos_pt.skills[code]`        | `basic2` = `basic1` em 206 de 207; exceção: Minato Hiraishin                                                                          |
| `jutsus[1]` (`ativa`)       | `skills.special` → texto                          |                                                                                                                                       |
| `jutsus[].kind = "passiva"` | —                                                 | a extração não tem campo de passiva; as passivas da wiki ficam                                                                        |
| `setBonuses`                | `suitBonus[0..3]`                                 | posição 0..3 = 5★+1, 5★+2, 5★+3, 6★; `hp`→vida, `attack`→ataque                                                                       |
| `recommendedEquipment`      | —                                                 | continua vazio. `equipment.{weaponId,armorId,bandanaId}` é o **equipamento inicial**, não recomendado → campo novo `starterEquipment` |
| — (novo) `inSummonPool`     | `isInSummonPool`                                  | só 56 de 207 são `true`; não significa "não obtível"                                                                                  |
| `values.silver/exp`         | —                                                 | significado não confirmado (provável valor ao consumir a carta). Proponho **não mostrar**                                             |
| `image` / `levels[].image`  | `imagens/characters/<id>_*__arte[_Nestrelas].png` | ver §8                                                                                                                                |

### 1.1 Atributos que o modelo não tem

`Stats` hoje: `vida, ataque, defesa, velocidade`. A extração tem mais 8:

| JSON               | Proposta (pt-BR, igual ao jogo/runas)                        | Formato                                            |
| ------------------ | ------------------------------------------------------------ | -------------------------------------------------- |
| `armor`            | `armadura`                                                   | inteiro                                            |
| `armorBreak`       | `penetracao` (runa "Penetração", sigla SEP)                  | inteiro                                            |
| `criticalChance`   | `chanceCritico`                                              | fração → exibir %                                  |
| `criticalDamage`   | `danoCritico`                                                | multiplicador (1,7 → 170%)                         |
| `durabilityChance` | `durabilidade` (runa "Durabilidade"/"Tenacidade", sigla RES) | fração → %                                         |
| `evasionChance`    | `evasao`                                                     | fração → %                                         |
| `precisionChance`  | `precisao`                                                   | fração → %                                         |
| `cured`            | `cura`                                                       | número (0 em quase todas; significado a confirmar) |

Proposta de tipos:

```ts
export interface Stats {
  vida;
  ataque;
  defesa;
  velocidade;
} // fica como está
export interface CombatStats {
  armadura: number;
  penetracao: number;
  chanceCritico: number;
  danoCritico: number;
  durabilidade: number;
  evasao: number;
  precisao: number;
  cura: number;
}
export type FullStats = Stats & CombatStats;

interface Card {
  gameId?: string;
  maxPlus?: number;
  baseStats?: FullStats; // "valores base do catálogo", seção própria na ficha
  starterEquipment?: { arma?: string; armadura?: string; bandana?: string }; // slugs
  inSummonPool?: boolean;
  fragmentItemSlug?: string; // item "Frag" com o mesmo nome
}
interface Jutsu {
  code?: string;
} // e `description` pode ter {damage}... (ver §1.4)
```

Os novos termos entram em `src/lib/glossary.ts` (só a definição que o jogo dá: as descrições das runas trazem o texto oficial de armadura, crítico, evasão, precisão, penetração e durabilidade).

### 1.2 Status por estrela (o ponto mais importante)

Os `levels[]` da wiki (ataque/vida no nível 1 de cada estrela) **não existem** na extração: ela só traz o valor base. Mas, comparando as 159 cartas:

- Em **145** cartas, todos os valores da wiki batem (±1) com `base × fator da estrela`, com fatores fixos **2★ ×1 · 3★ ×1,04 · 4★ ×1,1 · 5★ ×1,25 · 6★ ×1,5**.
- Em **14** cartas não batem (lista em §6.1).

Proposta: **manter os `levels[]` observados** como estão (são o que o jogo mostra) e **acrescentar `baseStats`** numa seção "Atributos base (catálogo)". Para as 37 cartas novas, `levels[]` fica vazio → "a confirmar". **Não** vou calcular estrelas com os fatores sem sua decisão (seria derivar valor, não extrair). Se quiser, os fatores podem virar um item em `/a-confirmar/` como "regra observada em 145 cartas".

### 1.3 Entradas: wiki × extração

- **Na wiki e na extração:** 159 de 159. Nenhuma carta da wiki falta na extração.
- **Só na extração:** 48.
  - **11 chefes/entradas de evento, proposta: não importar** (ataque 10.000 e vida 19.000.000 ou 0, fora da invocação): Pain (6172), Itachi (6173), Konan (6174), Hidan (6175), Sasori (6176), Zetsu (6177), Son Goku (6179), Matatabi (6180), Isobu (6181), Kokuo (6182), Chomei (6183). Ficam listados num comentário do script, para eu não "reencontrá-los" a cada importação.
  - **37 cartas novas, proposta: importar** com `baseStats`, jutsus do catálogo e `levels` "a confirmar": Gaara (6019), Hinata (6020), Jirobo, Kiba Inuzuka, Kidomaru, Neji Hyuga, Guy, Chiyo, Danzo, Haku, **Hidan (6031)**, Hiruzen, Jugo, Kabuto, Kakashi, Kakuzu, Kankuro, Kimimaro, Obito Uchiha, Orochimaru, Sakon, **Sasori (6042)**, Shizune, Tayuya, Tsunade, Anko de Natal, Nagato Uzumaki Boss (6128), Gamahiro, Kaguya Ōtsutsuki, Minato Namikaze, Kurama (6178), Killer Bee, Toneri Ōtsutsuki, Madara Susanoo, Hashirama Sennin, Maito Guy Noturno, Pakura de Natal.
    - Dúvida: **Nagato Uzumaki Boss**, **Kurama (6178)** (estrela máx. 5, skill da Juubi) e **Madara Susanoo** parecem chefes com status normais. Importo ou deixo de fora?
- **Nomes repetidos:** com os chefes fora, sobra uma carta por nome. As da wiki batem pelo status: `konan` = 6082, `pain` = 6089, `zetsu` = 6150. Hidan e Sasori jogáveis são 6031 e 6042 (novas) → slugs `hidan` e `sasori`. Não há colisão de slug.
- **Já existe na wiki com outro slug:** `kiba` (6027, espada Kiba, 4★) × "Kiba Inuzuka" (6022, novo) → `kiba-inuzuka`, sem colisão. `gaara-defesa` (6072) × "Gaara" (6019) → `gaara`.

### 1.4 Jutsus

- 107 textos; 96 códigos usados; **9 códigos sem texto** (`Action_Rasengan`, `Action_Kiba7Espada`, `Action_Chiyo`, `Action_Frozen`, `Action_WaterTree`, `ActionData_Foo`, `Action_DragonFuego`, `ActionData_Hashirama`, `ActionData_BasicMifune`), 12 usos em cartas.
- As descrições do catálogo têm 19 tipos de campo (`{damage}` 89×, `{targets}` 14×, `{rounds}` 14×, `{effectValue}`, `{heal}`, `{dot}`, `{chance}`...). Proposta: um componente `JutsuText` troca cada `{campo}` por um marcador "a confirmar" (o mesmo estilo de `Pending`) e a página entra em `/a-confirmar/` sob "Valores dos jutsus calculados na partida".
- **Para as 159 cartas existentes, proposta: manter os textos da wiki** (foram lidos na ficha do jogo e já têm os números, ex. "70% do ataque"). Guardo só o `code` em cada jutsu. Em **39 cartas o nome do jutsu do catálogo difere do visto no jogo** (lista em §6.3): mantenho o da wiki e listo no relatório.
- Para as 37 novas: texto do catálogo com os campos marcados; código sem texto → nome e descrição "a confirmar".

---

## 2. Equipamentos (`equipments.json` → `Equipment`)

Hoje `equipment.ts` está **vazio**, então não há conflito; posso mudar o tipo à vontade.

| Wiki                        | Extração              | Regra                                                                                                                                                                                                                                  |
| --------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`, `name`              | `name`                | Kunai (5) e Shurikens (4) etc. viram `kunai`, `shurikens`...                                                                                                                                                                           |
| `stars`                     | `baseStar`            | todos 2★                                                                                                                                                                                                                               |
| `slot: 1\|2\|3`             | `type`                | **trocar** por `type: "arma" \| "armadura" \| "bandana"` (o número de slot não aparece nos dados)                                                                                                                                      |
| `statBonus: Partial<Stats>` | `stats.*Bonus`        | → `Partial<FullStats>`: `attackBonus`→ataque, `defenseBonus`→defesa, `hpBonus`→vida, `critical`→chanceCritico, `durability`, `evasion`, `precision`, `armorBonus`→armadura, `armorBreakBonus`→penetracao, `curedBonus`→cura. Só os ≠ 0 |
| `setSlug`                   | —                     | sem dado de set → continua vazio; `equipmentSets` continua `[]`                                                                                                                                                                        |
| novo `upgrades`             | `upgrades[]`          | `{ rank: CardRank ("4+2" → {stars:4, plus:2}); costs: {itemSlug, quantity}[] }`. Os 72 `itemId` existem todos em `bag_items` → link para `/itens/<slug>/`                                                                              |
| novo `forms`                | `descriptions[]`      | o equipamento muda de nome por estrela (Kubikiribocho → Hiramekarei → Samehada...): `{fromStars, name, text}`                                                                                                                          |
| `image`                     | `imagens/equipments/` | ícone (`rosto`) por estrela                                                                                                                                                                                                            |

Dúvidas de significado: `armorBonus`/`armorBreakBonus`/`curedBonus` valem **1** (não 0,1). Mostro o valor cru, sem %, e marco a unidade como "a confirmar".

## 3. Itens (`bag_items.json` → `Item`)

429 entradas: 163 Material, 88 Frag, 70 Runa, 89 Consumíveis, 19 sem tag.

| Wiki                                             | Extração                                | Regra                                                                                                                                                                      |
| ------------------------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`, `name`                                   | `name`                                  | colisões de nome resolvidas com sufixo do id                                                                                                                               |
| novo `gameId`                                    | `id`                                    |                                                                                                                                                                            |
| `category`                                       | `tags` + `type`                         | Material→`material`; Consumiveis→`consumivel`; moedas (`gold`, `silver`, `Prata`, `Token*`, `lua`, `energy`, `exp`, Medalhas, Renome)→`moeda`; **novo** `fragmento` (Frag) |
| `description`                                    | `description`                           | texto do jogo                                                                                                                                                              |
| `summary`                                        | —                                       | 1ª frase da descrição                                                                                                                                                      |
| `usedFor` (hoje obrigatório)                     | —                                       | passa a **opcional**. Preencho só o que a própria extração liga: "Melhoria de equipamento: <nome> → 4★+2" (a partir de `upgrades`) e "Fragmento de <carta>"                |
| `source`                                         | `path`                                  | vazio em 121 → "a confirmar"                                                                                                                                               |
| `dropRate`                                       | —                                       | continua vazio                                                                                                                                                             |
| novo `silverValue`, `synthesis {amount, silver}` | `silverValue`, `synthesisAmount/Silver` | mostrar como "Valor de venda" e "Síntese" — **significado a confirmar**, posso deixar de fora se preferir                                                                  |

Páginas: proponho **não** criar página de item para as 70 runas (já cobertas por `/runas/`) nem para os 88 fragmentos (aparecem na ficha da carta). Ficam ~271 páginas de item.

## 4. Runas (`isRune` → `Rune`)

| Wiki                                                    | Extração                                                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `slug/name`                                             | `name` sem " Nível N" (`Hp` → "Vida")                                                                |
| `attribute` (sigla)                                     | mantém as siglas da wiki (SEP, EVA, ARMOR, PREC, Vida, CRÍ, RES); `attributeType` vira só referência |
| `values[0..9]`                                          | `status` de `Rune<X>-1..10` — completo nos 10 níveis                                                 |
| `estimates`, `estimateNote`                             | **saem**, já que não há mais nível sem valor                                                         |
| novo `description`                                      | `description`                                                                                        |
| `source`                                                | `path` ("Síntese de Runas e Lojas de Eventos", níveis 8–10 só "Síntese de Runas")                    |
| `runeRules.baseGoldCost` (20 ouro) / `fusionInputs` (4) | **não estão** na extração (`silverValue` 100 é prata, outra coisa) → ficam como estão                |

**Conflito grande** (§6.2): só a Vida bate com os prints do jogo. As outras 6 runas divergem do catálogo a partir do nível 3–4.

## 5. Bijuus, pets e promoção

**Bijuus** (`bijuus.json`, hoje `[]`): `name`, `baseStar`→`stars` (novo), `levelMax`, `stats.baseAttack`→`ataque`, `fury.max`→`furyMax`, `fury.perAttack`/`initial` (novos), `path`→`source`. `teamBonus`: não há na extração → "a confirmar". `furyAttack`: `attackSkillId` aponta para textos de **jutsus de cartas** (Shukaku → "Tornado Cortante", Kurama → "Shinra Tensei", Isobu e Matatabi o mesmo código). Parece reaproveitamento de código, não o golpe real; proposta: mostrar "a confirmar" e guardar o código. `armorBreak: 20000` e `absorbAtk` (300/600/900): significado desconhecido → não mostrar (ou mostrar como "campo do jogo, a confirmar").

**Pets** (novo tipo e nova seção `/pets/`, 19 páginas): `name`, `description`, `baseStar`, `stats.minSpeed/maxSpeed/initialSpeedBonus`, `path`→`source`. Sem imagem.

**Promoção de pets** (`pets_promote_config`): tabela de 1 página dentro de `/pets/`: níveis (velocidade exigida, custo em "Pedra de promoção" = item 998, redução de dano, precisão, durabilidade), estrela exigida, `starSpeed3/4/5`, teto de redução de dano (75%) e de buff (16%). `standardTalent`, `precisionScale`, `durabilityScale`, `promoteQuality`: significado a confirmar → só no relatório.

**Progressão de cartas** (`progression.ts`): a extração **não tem** custos de evolução de cartas. Fica como está.

---

## 6. Divergências wiki × extração

### 6.1 Status base que não batem com nenhum fator de estrela (14)

Valores da wiki (5★, nível 1) × catálogo × 1,25:

| Carta                | Wiki ATQ/HP | Catálogo ×1,25 | Observação                           |
| -------------------- | ----------- | -------------- | ------------------------------------ |
| hinata-mexicana      | 1068 / 1512 | 1265 / 1375    | catálogo igual ao da Hinata de Natal |
| hinata-de-natal      | 1060 / 1531 | 1265 / 1375    |                                      |
| ino-de-natal         | 1037 / 1562 | 1149 / 1699    |                                      |
| kakashi-de-natal     | 1215 / 1275 | 1233 / 1476    |                                      |
| konan-festival-lunar | 1315 / 1525 | 1309 / 1540    | quase                                |
| sakura-de-natal      | 1162 / 1262 | 1045 / 1953    | catálogo idêntico em 3 Sakuras       |
| sakura-cangaceira    | 1081 / 1487 | 1045 / 1953    |                                      |
| sakura-halloween     | 1052 / 1537 | 1045 / 1953    |                                      |
| shikamaru-de-natal   | 856 / 2066  | 1171 / 1994    |                                      |
| temari-de-natal      | 1313 / 1440 | 1270 / 1585    |                                      |
| temari-argentina     | 1280 / 1441 | 1270 / 1585    | idêntico à de Natal                  |
| sasuke-cangaceiro    | 1066 / 1412 | 1376 / 1444    | catálogo = Sasuke Uchiha             |
| sasuke-feiticeiro    | 1355 / 1412 | 1376 / 1444    | idem                                 |
| itachi-halloween     | 1243 / 1381 | 1359 / 1425    |                                      |

São quase todas skins, e o catálogo parece copiar o personagem original. **Proposta:** manter os valores observados da wiki em `levels` e mostrar `baseStats` do catálogo com um aviso "não confere com a ficha do jogo".

Outros conflitos de carta:

- **lee**: wiki 2★ (com status de 2★ a 6★ observados) × catálogo `baseStar: 3`. Proposta: manter 2★.
- **lee-embriagado**: wiki 6★ (só viu 6★) × catálogo `baseStar: 5`. Proposta: usar 5★ do catálogo; o nível 5★ fica "a confirmar".
- **zetsu** (6150): wiki **Cura** (bônus de conjunto de Cura: 6★ = vida 1845) × catálogo **Equilíbrio** (6★ = ataque 575). Os jutsus são de cura nos dois. Qual vale?
- **naruto-uzumaki**, **sasuke-uchiha**: `obtainedFrom` ganha "Jornada caps 26 / ...". Proposta: usar o texto do catálogo.
- **shisui-uchiha** (Loja especial), **suigetsu-hidrificacao**, **kisame-samehada**, **saqueador-de-***: wiki sem origem, catálogo tem → preencher.
- **zetsu-espiral**, **shiro-zetsu**: wiki tem "/ Elite caps. 18, 19, 21, 22, 23 e 24", que o catálogo não tem. Proposta: manter o da wiki (mais completo).
- 13 cartas: só diferença de "caps." × "caps" e "cap." × "caps". Proposta: usar o texto do catálogo.
- **Bônus de conjunto:** 4 cartas Híbrido (fada-de-natal, ino-perturbacao-da-mente, hagoromo, kushina-uzumaki) ganham as linhas 5★+3 (ataque 320) e 6★ (vida 1845) que as gravações não mostraram. 57 cartas de material/até 4★ têm `suitBonus` no catálogo, mas a ficha do jogo não mostra o bloco: proposta, continuar sem mostrar.

### 6.2 Runas

| Runa                   | Nível                      | Wiki (print)                              | Catálogo                                  |
| ---------------------- | -------------------------- | ----------------------------------------- | ----------------------------------------- |
| Penetração / Armadura  | 3 · 4 · 5 · 6 · 7 · 9 · 10 | 34 · 70 · 142 · 286 · 575 · 2300 · 4600   | 35 · 74 · 156 · 327 · 686 · 3026 · 6354   |
| Evasão / Precisão      | 4 · 5 · 8 · 9 · 10         | 70 · 142 · 1704 · 3400 · 6000             | 74 · 156 · 1879 · 3945 · 8285             |
| Crítico / Durabilidade | 4 · 5 · 6 · 7 · 8 · 9 · 10 | 90 · 180 · 362 · 726 · 1455 · 2910 · 5820 | 93 · 194 · 408 · 858 · 1801 · 3782 · 7943 |
| Vida                   | todos                      | =                                         | =                                         |

O nível 1 bate em todas. A Vida bate inteira. A diferença nas outras é grande e consistente: o jogo pode aplicar outra tabela no servidor, ou o catálogo pode estar desatualizado. (Curiosidade: o `durabilityScale` da promoção de pets é 5820, exatamente o Crítico/Durabilidade 10 visto no jogo.) **Preciso da sua decisão** (ver perguntas).

### 6.3 Nomes de jutsu (39 cartas)

Wiki (lido na ficha) → catálogo. Exemplos: naruto-uzumaki "Investida Direta" → "Folha Explosiva"; shikamaru-nara ativa "Kagemane no Jutsu" → "Insetos Devastadores"; itachi-uchiha "Yasaka Magatama" → "Amaterasu"; jiraya-sabio "Rasengan" → "Grande Aniquilação de Fogo"; doto/fubuki/mizore/nadare "Agulha de Gelo" → "Maré da Imperatriz"; **itachi-halloween** tem comum/ativa invertidos (wiki: Amaterasu comum, Izanagi ativa; catálogo: Izanagi comum, Amaterasu ativa). Proposta: manter o da wiki em todos e listar no relatório; o itachi-halloween eu marcaria para você reconferir no jogo.

### 6.4 Itens

- **pedra-lendaria**: bate com o item 35 "Pedra Lendária" ("Material Avançado para ninja 5E+3", Elite 20-10 a 24-10). Atualizo descrição e origem; mantenho o texto da wiki sobre as 500 unidades (vem da comunidade, a extração não tem).
- **certificado-de-nivel**: **não existe como item** no catálogo. "Certificado de Nivel" é uma **carta de material** (6121, já na wiki como carta `certificado-de-nivel`) e o fragmento dela (3007). Há também o item 51 "Certificado" ("Clones universais para sintetizar clones de personagens"). Proposta: o item da wiki vira o **fragmento 3007** e a progressão 4★+2 → 5★ passa a apontar para a **carta** `certificado-de-nivel`. Confirma?

---

## 7. O que continua "a confirmar"

Status por estrela das 37 cartas novas; campos `{damage}` etc. dos jutsus; 9 códigos de jutsu sem texto; `teamBonus` e golpe de fúria das bijuus; `dropRate` de todos os itens; `source` de 121 itens e das cartas sem `path`; unidade de `armorBonus`/`armorBreakBonus`/`curedBonus`; regras de fusão das runas (mantidas da wiki); imagens que faltam (19 pets, 5 bijuus, 10 itens, Kunai).

## 8. Imagens

| Catálogo           | Origem                                                                          | Destino proposto                                              | Quantas                          |
| ------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------- |
| Cartas             | `__arte_Nestrelas.png` / `__arte.png` (PNG transparente, ~400×400, sem moldura) | `public/img/cartas/<slug>-<N>.webp`                           | 272 artes, 207 cartas            |
| Cartas (miniatura) | `__rosto_Nestrelas.png` (102×104)                                               | `public/img/cartas/rosto/<slug>-<N>.webp`                     | só se a lista/tabela for usar    |
| Jutsus             | `__skill_basica/especial.png` (30×30)                                           | `public/img/jutsus/<code>.webp` (uma por código, sem repetir) | ~90                              |
| Itens              | `__faceItem.png` (~102×104)                                                     | `public/img/itens/<slug>.webp`                                | ~271 (sem runas e fragmentos)    |
| Equipamentos       | `__rosto_Nestrelas.png` + `__arte_*`                                            | `public/img/equipamentos/<slug>-<N>.webp`                     | 65 ícones (+52 artes, se quiser) |
| Bijuus             | `__arte_guilda.png`                                                             | `public/img/bijuus/<slug>.webp`                               | 5                                |

**Diferença das imagens atuais:** as 288 de `public/img/cartas/` são recortes 256×320 das gravações (moldura do card, fundo, estrelas e ícone de classe, meio borradas). As extraídas são a arte limpa do personagem, com fundo transparente, sem moldura, em tamanhos variados. Exemplo lado a lado: `public/img/cartas/ino-yamanaka-5.webp` × `extracao/wiki_data/imagens/characters/6000_Ino_Yamanaka__arte_5estrelas.png`. Nem toda estrela tem arte própria (ex.: Ino tem 2–5★, não 6★; outras só têm `arte`, sem estrela).

**Contagem:** ~600 páginas novas (37 cartas, 14 equipamentos, ~271 itens, 10 bijuus, 19 pets + promoção) × ~6 arquivos por página no export + ~700 imagens → estimativa de 4.500 a 5.500 arquivos, abaixo de 10.000. Confiro com o `count-output` no build.

## 9. Script

`scripts/import-extracao.ts` (rodado com `tsx`): lê `extracao/wiki_data/json/`, aplica as regras acima e escreve `src/data/generated/*.ts` (cartas-catalogo, equipamentos, itens, runas, bijuus, pets). Os arquivos escritos à mão (`cards.ts`, `cards-atlas.ts`, `progression.ts`, `guides.ts`, `updates.ts`) continuam a ser a fonte das observações do jogo; o repositório junta os dois pelo `gameId`, com prioridade para o valor observado onde houver conflito decidido assim. Conversão de imagens com `sharp` (já vem com o Next), só dos arquivos que alguma página referencia.
