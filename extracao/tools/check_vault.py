"""Confere o vault: links quebrados, imagens faltando e pipes sem escape em tabelas.

Uso: python -I tools/check_vault.py "obsidian/NRL Wiki"
"""
import os
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
root = Path(sys.argv[1]).resolve()
notes = {}
for dp, _, files in os.walk(root):
    for f in files:
        if f.endswith(".md"):
            full = Path(dp) / f
            notes[full.relative_to(root).as_posix()[:-3]] = full.read_text(encoding="utf-8")
imgs = set(os.listdir(root / "_img"))

LINK = re.compile(r"(!?)\[\[([^\]|\\]+)(?:\\?\|[^\]]*)?\]\]")
UNESCAPED = re.compile(r"\[\[[^\]]*[^\\\]]\|")
bad_links, bad_imgs, bad_rows = set(), set(), []
n_links = n_imgs = 0
for rel, txt in notes.items():
    for m in LINK.finditer(txt):
        target = m.group(2)
        if m.group(1):
            n_imgs += 1
            if target.split("/")[-1] not in imgs:
                bad_imgs.add(target)
        else:
            n_links += 1
            if target not in notes:
                bad_links.add((rel, target))
    for line in txt.splitlines():
        if line.startswith("|") and UNESCAPED.search(line):
            bad_rows.append((rel, line[:80]))

print(f"notas: {len(notes)}")
print(f"links: {n_links} (quebrados: {len(bad_links)}) {sorted(bad_links)[:3]}")
print(f"imagens embutidas: {n_imgs} (faltando: {len(bad_imgs)}) {sorted(bad_imgs)[:3]}")
print(f"linhas de tabela com | sem escape: {len(bad_rows)} {bad_rows[:3]}")
sys.exit(1 if bad_links or bad_imgs or bad_rows else 0)
