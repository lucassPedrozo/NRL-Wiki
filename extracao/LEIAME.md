# Ninja Return Legends: dados extraídos do APK

Pacote: `com.QuantumGames.NinjaServidorNaruto` (Unity 6000.0.85, IL2CPP)

Esta pasta guarda os dados reais extraídos do jogo, para substituir os valores provisórios (`mock: true`) da wiki.
Ela não entra no build do site: nada aqui é lido pelo Next.js.

O mapa no Obsidian fica num cofre separado: `Desktop\Projetos Desenvolvimento\NRL Wiki`
(no Obsidian: "Abrir pasta como cofre"). Comece pela nota `00 Início`.

## O que tem aqui

| Pasta | Conteúdo | No git |
|---|---|---|
| `wiki_data/csv/` | Status em tabela: personagens, itens, equipamentos, bijuus, pets, textos das skills | sim |
| `wiki_data/json/` | Os mesmos dados em JSON completo (inclui listas de melhorias e bônus) | sim |
| `wiki_data/imagens/characters/` | Por personagem: `<id>_<nome>__arte_Nestrelas`, `__rosto_Nestrelas`, `__skill_basica`, `__skill_especial` | sim |
| `wiki_data/imagens/bag_items/` | Ícone de cada item: `<id>_<nome>__faceItem.png` | sim |
| `wiki_data/imagens/equipments/` | Por equipamento: `<id>_<nome>__arte_Nestrelas` e `__rosto_Nestrelas` (ícone) | sim |
| `wiki_data/imagens/bijuus/` | Arte de chefe de guilda (só 5 dos 10 bijuus têm) | sim |
| `wiki_data/imagens/meu_pet/` | Retrato dos pets da tela "Meu Pet" (Kuraminha, Shukakinho, Matatabinha, Isobuzinho) | sim |
| `wiki_data/imagens/mapa_imagens.csv` | Tabela ID → arquivo de imagem | sim |
| `tools/` | Scripts de extração e do gerador do cofre | sim |
| `assets/` | Tudo o que foi extraído, sem filtro: 5,8 mil sprites, texturas, 232 sons. `assets/index.csv` lista tudo | não (~750 MB) |
| `raw/` | Arquivos originais copiados do BlueStacks (APK, caches) | não (~420 MB) |
| `ic/` | Cache de imagens baixadas pelo jogo (banners) | não |

## Atualizar depois de um patch do jogo

1. Abra o jogo no BlueStacks e passe pelas telas para ele baixar tudo.
2. Ative o ADB (Configurações → Avançado) e copie de novo `base.apk`, `files/api_catalog_cache` e `UnityCache`
   (empacotado em tar no emulador, porque os caminhos passam do limite do Windows). Desligue o ADB ao terminar.
3. Na raiz do projeto, rode:

```
python -I extracao/tools/convert_catalog.py extracao/raw/files extracao/wiki_data
python -P -E extracao/tools/extract_assets.py extracao/raw/uc.tar extracao/raw/apk/assets/bin/Data extracao/assets
python -P -E extracao/tools/map_images.py extracao/raw/uc.tar extracao/raw/apk/assets/bin/Data extracao/wiki_data
python -I extracao/tools/build_obsidian.py extracao/wiki_data "C:/Users/Lucas/Desktop/Projetos Desenvolvimento/NRL Wiki"
python -I extracao/tools/check_vault.py "C:/Users/Lucas/Desktop/Projetos Desenvolvimento/NRL Wiki"
```

O gerador do cofre recria as notas, mas preserva a pasta `.obsidian` (plugins e configurações).
Anotações feitas à mão dentro das notas geradas são sobrescritas: escreva-as em notas separadas.

Requer Python 3 e `pip install UnityPy`.
