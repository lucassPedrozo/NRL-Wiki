"""Extrai sprites (PNG), texturas soltas e áudios do jogo.

Fontes: o tar do UnityCache (pacotes baixados) e a pasta assets/bin/Data do APK.
Uso: python -P -E tools/extract_assets.py raw/uc.tar raw/apk/assets/bin/Data assets

Saída:
  assets/<grupo>/<nome>.png   grupo = prefixo do nome sem números (profile_image, action, eff_poison...)
  assets/audio/<nome>.wav|ogg
  assets/index.csv            lista tudo, com o ID numérico extraído do nome
"""
import csv
import os
import re
import sys
import tarfile
from pathlib import Path

import UnityPy

SAFE = re.compile(r'[<>:"/\\|?*\x00-\x1f]')
PREFIX = re.compile(r"^([A-Za-z]+(?:_[A-Za-z]+)*)")


def group(name: str) -> str:
    m = PREFIX.match(name)
    return (m.group(1).lower() if m else "outros")[:40]


def long_path(p: Path) -> str:
    """Prefixo \\\\?\\ para passar do limite de 260 caracteres do Windows."""
    s = str(p.resolve())
    return "\\\\?\\" + s if os.name == "nt" and len(s) > 240 else s


def unique(path: Path) -> Path:
    if not os.path.exists(long_path(path)):
        return path
    i = 2
    while os.path.exists(long_path(p := path.with_name(f"{path.stem}__{i}{path.suffix}"))):
        i += 1
    return p


def sources(tar_path: str, data_dir: str):
    with tarfile.open(tar_path) as tar:
        for m in tar:
            if m.name.endswith("__data"):
                yield "cache", tar.extractfile(m).read()
    # pasta do APK: carregada de uma vez para resolver dependências entre arquivos
    yield "apk", data_dir


def main(tar_path: str, data_dir: str, out: Path):
    rows, seen, fails = [], set(), 0
    for origin, src in sources(tar_path, data_dir):
        env = UnityPy.load(src)
        for obj in env.objects:
            t = obj.type.name
            if t not in ("Sprite", "Texture2D", "AudioClip"):
                continue
            try:
                d = obj.read()
                name = SAFE.sub("_", d.m_Name or f"sem_nome_{obj.path_id}").strip() or f"sem_nome_{obj.path_id}"
                if t in ("Sprite", "Texture2D"):
                    img = d.image
                    if img.width <= 4 or img.height <= 4:
                        continue
                    key = (name, img.size, hash(img.tobytes()))
                    if key in seen:
                        continue
                    seen.add(key)
                    # Texture2D só entra se não houver sprite com o mesmo nome (evita atlas duplicado)
                    sub = "" if t == "Sprite" else "_texturas"
                    p = unique(out / (group(name) + sub) / f"{name}.png")
                    os.makedirs(long_path(p.parent), exist_ok=True)
                    img.save(long_path(p), "PNG")
                    size = f"{img.width}x{img.height}"
                else:
                    for fname, data in d.samples.items():
                        p = unique(out / "audio" / SAFE.sub("_", fname))
                        os.makedirs(long_path(p.parent), exist_ok=True)
                        with open(long_path(p), "wb") as f:
                            f.write(data)
                    size = ""
                ids = re.findall(r"\d{3,}", name)
                rows.append((t, name, group(name), ids[-1] if ids else "", size, origin, p.relative_to(out).as_posix()))
            except Exception as e:
                fails += 1
                print(f"falhou {t} {obj.path_id}: {e}", file=sys.stderr)

    # remove texturas que já existem como sprite com mesmo nome
    sprite_names = {r[1] for r in rows if r[0] == "Sprite"}
    kept = []
    for r in rows:
        if r[0] == "Texture2D" and r[1] in sprite_names:
            os.remove(long_path(out / r[6]))
            continue
        kept.append(r)
    for d in sorted(out.glob("*_texturas"), reverse=True):
        if not any(d.iterdir()):
            d.rmdir()

    with (out / "index.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["tipo", "nome", "grupo", "id", "tamanho", "origem", "arquivo"])
        w.writerows(sorted(kept, key=lambda r: (r[2], r[1])))
    count = lambda t: sum(r[0] == t for r in kept)
    print(f"{count('Sprite')} sprites, {count('Texture2D')} texturas, {count('AudioClip')} áudios, {fails} falhas")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], Path(sys.argv[3]))
