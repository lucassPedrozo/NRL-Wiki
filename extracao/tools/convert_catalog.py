"""Converte o cache de catálogo do jogo (raw/files/api_catalog_cache) em JSON limpo e CSV.

Uso: python -I tools/convert_catalog.py raw/files wiki_data
"""
import csv
import json
import sys
from pathlib import Path


def load_cache(path: Path):
    text = path.read_text(encoding="utf-8-sig")
    # primeira linha é o ETag HTTP (W/"..."), o resto é o JSON
    first, _, rest = text.partition("\n")
    body = rest if first.startswith('W/"') else text
    return json.loads(body)


def unwrap(data):
    """Algumas respostas vêm como {"success":true,"items":[...]}."""
    if isinstance(data, dict):
        lists = [v for k, v in data.items() if isinstance(v, list) and k != "tags"]
        if len(lists) == 1:
            return lists[0]
    return data


def flatten(obj, prefix=""):
    out = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            out.update(flatten(v, f"{prefix}{k}."))
    elif isinstance(obj, list):
        if all(not isinstance(x, (dict, list)) for x in obj):
            out[prefix[:-1]] = "; ".join(str(x) for x in obj)
        else:
            # listas complexas (upgrades, skills...) ficam como JSON numa célula
            out[prefix[:-1]] = json.dumps(obj, ensure_ascii=False)
    else:
        out[prefix[:-1]] = obj
    return out


def write_csv(rows, path: Path):
    flat = [flatten(r) for r in rows]
    cols = []
    for r in flat:
        for k in r:
            if k not in cols:
                cols.append(k)
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(flat)
    return len(flat), len(cols)


def main(src: Path, dst: Path):
    (dst / "json").mkdir(parents=True, exist_ok=True)
    (dst / "csv").mkdir(parents=True, exist_ok=True)
    for f in sorted((src / "api_catalog_cache").glob("*.cache")):
        name = f.stem.replace("-catalog", "")
        data = load_cache(f)
        (dst / "json" / f"{name}.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        rows = unwrap(data)
        if isinstance(rows, list) and rows and isinstance(rows[0], dict):
            n, c = write_csv(rows, dst / "csv" / f"{name}.csv")
            print(f"{name}: {n} linhas, {c} colunas")
        else:
            print(f"{name}: config (só JSON)")

    loc = src / "localized_texts_pt.json"
    if loc.exists():
        data = json.loads(loc.read_text(encoding="utf-8-sig"))
        (dst / "json" / "textos_pt.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        for section, entries in data.items():
            if isinstance(entries, dict) and entries and all(isinstance(v, dict) for v in entries.values()):
                rows = [{"key": k, **v} for k, v in entries.items()]
                n, _ = write_csv(rows, dst / "csv" / f"textos_{section}.csv")
                print(f"textos_{section}: {n} linhas")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
