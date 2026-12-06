"""Liga cada personagem/item/pet/bijuu do catálogo às suas imagens.

Lê os objetos de dados do jogo (ex.: PersonagemData_InoYamanaka) que têm um campo "id"
igual a um ID do catálogo, segue as referências de Sprite dentro deles e salva:
  wiki_data/imagens/<catalogo>/<id>_<nome>__<campo>.png
  wiki_data/imagens/mapa_imagens.csv

Uso: python -P -E tools/map_images.py raw/uc.tar raw/apk/assets/bin/Data wiki_data
"""
import csv
import json
import os
import re
import sys
import tarfile
from pathlib import Path

import UnityPy

SAFE = re.compile(r'[<>:"/\\|?*\x00-\x1f]')


def long_path(p: Path) -> str:
    s = str(p.resolve())
    return "\\\\?\\" + s if os.name == "nt" and len(s) > 240 else s


def slug(s: str) -> str:
    s = SAFE.sub("", s).strip().replace(" ", "_")
    return s[:40]


def load_catalog(wiki: Path):
    ids = {}
    for n in ["characters", "bag_items", "equipments", "bijuus", "pets"]:
        d = json.loads((wiki / "json" / f"{n}.json").read_text(encoding="utf-8"))
        if isinstance(d, dict):
            d = d["items"]
        for x in d:
            ids[(n, str(x["id"]))] = x.get("name", "")
    return ids


# IDs se repetem entre catálogos (equipamento 4 e item 4), então o catálogo vem da classe do objeto.
CLASS_TO_CATALOG = {
    "PersonagemData": "characters",
    "EquipamentData": "equipments",
    "ItemData": "bag_items",
    "FragmentItemData": "bag_items",
    "RuneItemData": "bag_items",
    "ItemChestData": "bag_items",
}
# catálogos sem lista na API: aceita qualquer objeto e usa o nome do objeto como ID
NO_API = {"equipments", "bosses"}


def walk(node, path=""):
    """Gera (caminho_do_campo, PPtr) para cada referência dentro de um objeto lido."""
    if hasattr(node, "m_PathID") and hasattr(node, "m_FileID"):
        if node.m_PathID:
            yield path, node
        return
    if isinstance(node, (list, tuple)):
        for i, v in enumerate(node):
            yield from walk(v, f"{path}[{i}]")
        return
    d = getattr(node, "__dict__", None)
    if d is None:
        return
    for k, v in d.items():
        if k.startswith("m_") and k in ("m_GameObject", "m_Script", "object_reader", "assets_file"):
            continue
        if k in ("object_reader", "assets_file", "reader"):
            continue
        yield from walk(v, f"{path}.{k}" if path else k)


def label(field: str, owner) -> str:
    """Nome curto para o campo, usando a estrela quando houver (visualSet.characterVisuais[2].iconStar -> art_4estrelas)."""
    m = re.match(r"visualSet\.(\w+)\[(\d+)\]\.iconStar$", field)
    if m:
        lst = getattr(owner.visualSet, m.group(1))
        star = getattr(lst[int(m.group(2))], "star", None)
        kind = {"characterVisuais": "arte", "rostoVisuais": "rosto"}.get(m.group(1), m.group(1))
        return f"{kind}_{int(star)}estrelas" if star else kind
    field = field.replace("mainSkill.actionSprite", "skill_basica").replace("specialSkill.actionSprite", "skill_especial")
    field = field.replace("passiveSkill.actionSprite", "skill_passiva")
    return re.sub(r"[^\w]+", "_", field).strip("_")


def walk_refs(node, path=""):
    """Gera (caminho, nome_do_sprite) para AssetReferences com m_SubObjectName de Sprite."""
    if isinstance(node, dict):
        sub = node.get("m_SubObjectName")
        if sub and "Sprite" in str(node.get("m_SubObjectType", "")):
            yield path, sub
            return
        for k, v in node.items():
            yield from walk_refs(v, f"{path}.{k}" if path else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from walk_refs(v, f"{path}[{i}]")


def label_dict(field: str, tt: dict) -> str:
    m = re.match(r"visualSet\.(\w+)\[(\d+)\]\.iconStarRef$", field)
    if m:
        star = tt["visualSet"][m.group(1)][int(m.group(2))].get("star")
        kind = {"characterVisuais": "arte", "rostoVisuais": "rosto"}.get(m.group(1), m.group(1))
        return f"{kind}_{int(star)}estrelas" if star else kind
    return re.sub(r"[^\w]+", "_", field.replace("Ref", "")).strip("_")


_SPRITES = None


def sprite_index(env):
    global _SPRITES
    if _SPRITES is None:
        _SPRITES = {}
        for o in env.objects:
            if o.type.name == "Sprite":
                try:
                    _SPRITES.setdefault(o.peek_name(), []).append(o)
                except Exception:
                    pass
    return _SPRITES


def main(tar_path, data_dir, wiki: Path):
    catalog = load_catalog(wiki)
    blobs = []
    with tarfile.open(tar_path) as tar:
        for m in tar:
            if m.name.endswith("__data"):
                blobs.append(tar.extractfile(m).read())
    env = UnityPy.load(data_dir, *blobs)

    out = wiki / "imagens"
    rows, done = [], set()
    for obj in env.objects:
        if obj.type.name != "MonoBehaviour":
            continue
        try:
            tt = obj.read_typetree()
        except Exception:
            continue
        if not isinstance(tt, dict) or not tt.get("id"):
            continue
        try:
            data = obj.read()
            cls = data.m_Script.read().m_ClassName
        except Exception as e:
            print(f"falhou ler {tt.get('m_Name')}: {e}", file=sys.stderr)
            continue
        cat = CLASS_TO_CATALOG.get(cls)
        if not cat:
            continue
        oid = str(tt["id"])
        if cat in NO_API:
            # equipamentos fora da lista da API ainda existem no jogo: usa o nome do objeto de dados
            name = catalog.get((cat, oid)) or tt.get("nome", "")
        elif (cat, oid) in catalog:
            name = catalog[(cat, oid)]
        else:
            continue
        candidates = []
        for field, ptr in walk(data):
            try:
                target = ptr.deref()
                if target is None or target.type.name not in ("Sprite", "Texture2D"):
                    continue
                candidates.append((label(field, data), target))
            except Exception:
                continue
        # referências indiretas (Addressables): trazem o nome do sprite em m_SubObjectName
        for field, sub in walk_refs(tt):
            for target in sprite_index(env).get(sub, [])[:1]:
                candidates.append((label_dict(field, tt), target))
        for lab, target in candidates:
            try:
                img = target.read().image
            except Exception:
                continue
            key = (cat, oid, lab)
            if key in done:
                continue
            done.add(key)
            p = out / cat / f"{oid}_{slug(name)}__{lab}.png"
            os.makedirs(long_path(p.parent), exist_ok=True)
            img.save(long_path(p), "PNG")
            rows.append((cat, oid, name, lab, f"{img.width}x{img.height}", tt.get("m_Name", ""), p.relative_to(wiki).as_posix()))

    # bijuus não têm objeto de dados; a única arte é a do chefe de guilda (guild_bijuu_<nome>)
    for (cat, oid), name in catalog.items():
        if cat != "bijuus":
            continue
        key = re.sub(r"[^a-z]", "", name.lower())
        for suffix, lab in (("", "arte_guilda"), ("_fx", "efeito_guilda")):
            for target in sprite_index(env).get(f"guild_bijuu_{key}{suffix}", [])[:1]:
                img = target.read().image
                p = out / cat / f"{oid}_{slug(name)}__{lab}.png"
                os.makedirs(long_path(p.parent), exist_ok=True)
                img.save(long_path(p), "PNG")
                rows.append((cat, oid, name, lab, f"{img.width}x{img.height}", f"guild_bijuu_{key}{suffix}", p.relative_to(wiki).as_posix()))

    # pets de companhia da tela "Meu Pet" (Kuraminha, Shukakinho...): retrato completo <nome>_portrait
    done_portraits = set()
    for o in env.objects:
        if o.type.name not in ("Sprite", "Texture2D"):
            continue
        try:
            n = o.peek_name()
        except Exception:
            continue
        if not n.endswith("_portrait") or n in done_portraits:
            continue
        done_portraits.add(n)
        img = o.read().image
        base = n[: -len("_portrait")]
        p = out / "meu_pet" / f"{base}__retrato.png"
        os.makedirs(long_path(p.parent), exist_ok=True)
        img.save(long_path(p), "PNG")
        rows.append(("meu_pet", base, base, "retrato", f"{img.width}x{img.height}", n, p.relative_to(wiki).as_posix()))

    rows.sort()
    with (out / "mapa_imagens.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["catalogo", "id", "nome", "imagem", "tamanho", "objeto_do_jogo", "arquivo"])
        w.writerows(rows)
    from collections import Counter
    per = Counter(r[0] for r in rows)
    ents = Counter(r[0] for r in {(r[0], r[1]) for r in rows})
    for c in per:
        print(f"{c}: {ents[c]} entradas com imagem, {per[c]} imagens")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], Path(sys.argv[3]))
