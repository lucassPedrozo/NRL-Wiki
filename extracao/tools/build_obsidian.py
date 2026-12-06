"""Gera um vault do Obsidian com todos os dados extraídos do jogo.

Uso: python -I tools/build_obsidian.py wiki_data "obsidian/NRL Wiki"

Cada entrada vira uma nota com:
  - propriedades YAML (todos os campos, prontos para copiar para a wiki ou consultar com Dataview)
  - texto legível com tabelas de status
  - links para notas relacionadas (equipamentos, skills, itens de melhoria, fragmentos)
  - imagens embutidas e a lista de arquivos de imagem
"""
import csv
import json
import os
import re
import shutil
import sys
from collections import defaultdict
from pathlib import Path

ELEMENTOS = {
    "Element_Attack": "Ataque", "Element_Balance": "Equilíbrio", "Element_Cure": "Cura",
    "Element_Defense": "Defesa", "Element_Hibrido": "Híbrido",
}
STATS_PERSONAGEM = [
    ("attack", "Ataque"), ("defense", "Defesa"), ("hp", "HP"), ("speed", "Velocidade"),
    ("armor", "Armadura"), ("armorBreak", "Quebra de armadura"), ("criticalChance", "Chance de crítico"),
    ("criticalDamage", "Dano crítico"), ("durabilityChance", "Durabilidade"), ("evasionChance", "Evasão"),
    ("precisionChance", "Precisão"), ("cured", "Cura recebida"),
]
STATS_EQUIP = [
    ("attackBonus", "Ataque"), ("defenseBonus", "Defesa"), ("hpBonus", "HP"), ("speedBonus", "Velocidade"),
    ("critical", "Crítico"), ("durability", "Durabilidade"), ("evasion", "Evasão"), ("precision", "Precisão"),
    ("armorBonus", "Armadura"), ("armorBreakBonus", "Quebra de armadura"), ("curedBonus", "Cura"),
]
STATS_BIJUU = [
    ("baseAttack", "Ataque base"), ("armorBreak", "Quebra de armadura"), ("defenseBase", "Defesa base"),
    ("armorBase", "Armadura base"), ("hpBase", "HP base"), ("criticoBase", "Crítico base"),
    ("durabilityBase", "Durabilidade base"), ("precisionBase", "Precisão base"), ("missBase", "Evasão base"),
]
TIPO_EQUIP = {"Weapon": "Arma", "Armor": "Armadura", "Bandana": "Acessório"}
ATRIBUTOS = {"hp": "HP", "attack": "Ataque", "defense": "Defesa", "armor": "Armadura", "speed": "Velocidade"}
# pets da tela "Meu Pet": nome do arquivo -> (nome no jogo, bijuu de origem)
MEU_PET = {
    "kuraminha": ("Kuraminha", "Kurama"), "shukaku": ("Shukakinho", "Shukaku"),
    "matatabi": ("Matatabinha", "Matatabi"), "isobu": ("Isobuzinho", "Isobu"),
}
PCT_FIELDS = {"criticalChance", "durabilityChance", "evasionChance", "precisionChance", "critical",
              "durability", "evasion", "precision"}


def lp(p: Path) -> str:
    """Caminho com prefixo de caminho longo, para passar do limite de 260 caracteres do Windows."""
    s = str(Path(p).resolve())
    return "\\\\?\\" + s if os.name == "nt" and len(s) > 240 else s


def safe(name: str) -> str:
    s = re.sub(r'[\\/:*?"<>|#^\[\]]', "", str(name)).strip().rstrip(".")
    return s or "sem nome"


def fmt(key, v):
    if isinstance(v, float) and key in PCT_FIELDS:
        return f"{v * 100:g}%"
    if isinstance(v, float):
        return f"{v:g}"
    return str(v)


def yaml_value(v):
    if v is None:
        return "null"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return f"{v:g}" if isinstance(v, float) else str(v)
    if isinstance(v, list):
        return "[" + ", ".join(yaml_value(x) for x in v) + "]"
    s = str(v)
    return json.dumps(s, ensure_ascii=False)


def frontmatter(props: dict) -> str:
    lines = ["---"]
    for k, v in props.items():
        if isinstance(v, dict):
            lines.append(f"{k}:")
            for k2, v2 in v.items():
                lines.append(f"  {k2}: {yaml_value(v2)}")
        else:
            lines.append(f"{k}: {yaml_value(v)}")
    lines.append("---")
    return "\n".join(lines) + "\n"


class Vault:
    def __init__(self, src: Path, out: Path):
        self.src, self.out = src, out
        self.notes = {}          # caminho relativo -> conteúdo
        self.link_of = {}        # (tipo, id) -> "Pasta/Nome"
        self.images = defaultdict(list)  # (catalogo, id) -> [(rotulo, caminho no vault)]
        self.used_in = defaultdict(set)  # item id -> {link de equipamento}
        self.pendencias = []

    def J(self, name):
        return json.loads((self.src / "json" / f"{name}.json").read_text(encoding="utf-8"))

    def link(self, kind, oid, fallback=None):
        target = self.link_of.get((kind, str(oid)))
        if not target:
            return fallback if fallback is not None else f"`{oid}`"
        return f"[[{target}|{target.split('/')[-1]}]]"

    def register(self, kind, oid, folder, name, taken):
        base = safe(name)
        if base.lower() in taken[folder]:
            base = f"{base} ({oid})"
        taken[folder].add(base.lower())
        self.link_of[(kind, str(oid))] = f"{folder}/{base}"

    def gallery(self, cat, oid, main_pref=None):
        imgs = self.images.get((cat, str(oid)), [])
        if not imgs:
            return "", []
        main = None
        for pref in main_pref or []:
            cands = [i for i in imgs if i[0].startswith(pref)]
            if cands:
                main = sorted(cands, key=lambda i: i[0])[-1]
                break
        parts = []
        if main:
            parts.append(f"![[{main[1]}|300]]\n")
        rest = [i for i in imgs if i is not main]
        if rest:
            parts.append("## Galeria\n")
            parts.append("| Imagem | Variação |\n|---|---|")
            for lab, path in sorted(rest):
                parts.append(f"| ![[{path}|96]] | {lab} |")
            parts.append("")
        refs = ["## Referências de imagem\n", "| Variação | Arquivo |", "|---|---|"]
        refs += [f"| {lab} | `{path.split('/')[-1]}` |" for lab, path in sorted(imgs)]
        return "\n".join(parts), refs

    # ------------------------------------------------------------------ dados
    def load(self):
        self.chars = self.J("characters")
        self.equips = self.J("equipments")
        self.items = self.J("bag_items")["items"]
        self.bijuus = self.J("bijuus")
        self.pets = self.J("pets")
        self.promo = self.J("pets_promote_config")["config"]
        self.skill_txt = self.J("textos_pt")["skills"]

        mapa = list(csv.DictReader((self.src / "imagens" / "mapa_imagens.csv").open(encoding="utf-8-sig")))
        self.copy_list = []  # (origem, destino no vault)
        prefix = {"characters": "char", "bag_items": "item", "equipments": "equip", "bijuus": "bijuu", "meu_pet": "meupet"}
        for r in mapa:
            # nomes curtos e estáveis (o limite de 260 caracteres do Windows quebra nomes longos)
            short = f"{prefix.get(r['catalogo'], r['catalogo'])}_{safe(r['id']).replace(' ', '_')}_{r['imagem']}.png"
            vault_path = f"_img/{short}"
            self.images[(r["catalogo"], r["id"])].append((r["imagem"], vault_path))
            self.copy_list.append((self.src / r["arquivo"], vault_path))

        taken = defaultdict(set)
        for c in self.chars:
            self.register("char", c["id"], "Personagens", c["name"], taken)
        for e in self.equips:
            self.register("equip", e["id"], "Equipamentos", e["name"], taken)
        for i in self.items:
            self.register("item", i["id"], self.item_folder(i), i["name"], taken)
        for b in self.bijuus:
            self.register("bijuu", b["id"], "Bijuus", b["name"], taken)
        for p in self.pets:
            self.register("pet", p["id"], "Pets de Batalha", p["name"], taken)
        for key, (nome, _) in MEU_PET.items():
            self.register("meupet", key, "Meu Pet", nome, taken)
        codes = set(self.skill_txt)
        for c in self.chars:
            codes |= {v for v in (c.get("skills") or {}).values() if v}
        codes |= {b["attackSkillId"] for b in self.bijuus if b.get("attackSkillId")}
        self.skill_codes = sorted(codes)
        for code in self.skill_codes:
            name = (self.skill_txt.get(code) or {}).get("name") or code
            self.register("skill", code, "Skills", name, taken)

        self.char_by_name = defaultdict(list)
        for c in self.chars:
            self.char_by_name[c["name"]].append(c)
        self.skill_users = defaultdict(list)
        for c in self.chars:
            for slot, code in (c.get("skills") or {}).items():
                if code:
                    self.skill_users[code].append((c, slot))
        for b in self.bijuus:
            if b.get("attackSkillId"):
                self.skill_users[b["attackSkillId"]].append((b, "bijuu"))
        for e in self.equips:
            for up in e.get("upgrades", []):
                for req in up.get("requires", []):
                    self.used_in[str(req["itemId"])].add(e["id"])

    @staticmethod
    def item_folder(i):
        if i.get("isRune"):
            return "Runas"
        tags = i.get("tags") or []
        if "Frag" in tags:
            return "Itens/Fragmentos"
        if "Consumiveis" in tags:
            return "Itens/Consumíveis"
        if "Material" in tags:
            return "Itens/Materiais"
        return "Itens/Outros"

    # ------------------------------------------------------------------ notas
    def add(self, rel_link, content):
        # dentro de tabelas o "|" de [[alvo|texto]] quebra a coluna: o Obsidian exige "\|"
        fixed = []
        for line in content.split("\n"):
            if line.startswith("|"):
                line = re.sub(r"\[\[[^\]]*\]\]", lambda m: m.group(0).replace("|", "\\|"), line)
            fixed.append(line)
        self.notes[rel_link + ".md"] = "\n".join(fixed)

    def build_chars(self):
        for c in self.chars:
            st = c.get("stats", {})
            props = {
                "tipo": "personagem", "id": c["id"], "nome": c["name"],
                "estrelas_base": int(c.get("baseStar") or 0), "estrelas_max": c.get("maxStars"),
                "elemento": ELEMENTOS.get(c.get("elementType"), c.get("elementType")),
                "origem": c.get("path") or "", "invocavel": c.get("isInSummonPool"),
                "stats": {k: st.get(k) for k, _ in STATS_PERSONAGEM},
                "equipamento": c.get("equipment") or {},
                "skills": c.get("skills") or {},
                "valor_prata": (c.get("values") or {}).get("silver"),
                "valor_exp": (c.get("values") or {}).get("exp"),
                "tags": ["personagem", "elemento/" + ELEMENTOS.get(c.get("elementType"), "outro").lower()],
            }
            img, refs = self.gallery("characters", c["id"], ["arte", "rosto"])
            body = [frontmatter(props), f"# {c['name']}\n", img]
            body += ["| | |", "|---|---|",
                     f"| ID | {c['id']} |",
                     f"| Estrelas | {c.get('baseStar')}★ → {c.get('maxStars')}★ |",
                     f"| Elemento | {props['elemento']} |",
                     f"| Como obter | {c.get('path') or '—'} |",
                     f"| Invocável | {'Sim' if c.get('isInSummonPool') else 'Não'} |",
                     f"| Valor | {props['valor_prata']} prata · {props['valor_exp']} exp |", ""]
            body += ["## Atributos base\n", "| Atributo | Valor |", "|---|---|"]
            body += [f"| {lab} | {fmt(k, st.get(k))} |" for k, lab in STATS_PERSONAGEM if k in st]
            eq = c.get("equipment") or {}
            body += ["", "## Equipamento inicial\n",
                     f"- Arma: {self.link('equip', eq.get('weaponId'))}",
                     f"- Armadura: {self.link('equip', eq.get('armorId'))}",
                     f"- Acessório: {self.link('equip', eq.get('bandanaId'))}", ""]
            sk = c.get("skills") or {}
            body += ["## Skills\n", "| Slot | Skill | Ícone |", "|---|---|---|"]
            icons = dict(self.images.get(("characters", c["id"]), []))
            for slot, lab, icon in (("basic1", "Básica 1", "skill_basica"), ("basic2", "Básica 2", "skill_basica"),
                                    ("special", "Especial", "skill_especial"), ("passive", "Passiva", "skill_passiva")):
                if sk.get(slot):
                    ic = f"![[{icons[icon]}|48]]" if icon in icons else ""
                    body.append(f"| {lab} | {self.link('skill', sk[slot])} | {ic} |")
            for slot in sk:
                if slot not in ("basic1", "basic2", "special", "passive") and sk[slot]:
                    body.append(f"| {slot} | {self.link('skill', sk[slot])} | |")
            if c.get("suitBonus"):
                body += ["", "## Bônus de conjunto\n", "| Nível | Atributo | Valor |", "|---|---|---|"]
                for n, b in enumerate(c["suitBonus"], 1):
                    body.append(f"| {n} | {ATRIBUTOS.get(b['attribute'], b['attribute'])} | +{b['value']} |")
            frags = [i for i in self.items if "Frag" in (i.get("tags") or []) and i["name"] == c["name"]]
            if frags:
                body += ["", "## Fragmentos\n"] + [f"- {self.link('item', f['id'])}" for f in frags]
            if refs:
                body += [""] + refs
            self.add(self.link_of[("char", c["id"])], "\n".join(body) + "\n")

    def build_equips(self):
        for e in self.equips:
            st = e.get("stats", {})
            props = {"tipo": "equipamento", "id": e["id"], "nome": e["name"],
                     "slot": TIPO_EQUIP.get(e.get("type"), e.get("type")), "estrelas_base": e.get("baseStar"),
                     "stats": st, "tags": ["equipamento", "equipamento/" + (TIPO_EQUIP.get(e.get("type"), "outro")).lower()]}
            img, refs = self.gallery("equipments", e["id"], ["rosto", "arte"])
            body = [frontmatter(props), f"# {e['name']}\n", img,
                    f"**Tipo:** {props['slot']} · **Estrelas base:** {e.get('baseStar')}★ · **ID:** {e['id']}\n",
                    "## Bônus base\n", "| Atributo | Valor |", "|---|---|"]
            body += [f"| {lab} | {fmt(k, st[k])} |" for k, lab in STATS_EQUIP if st.get(k)]
            if e.get("upgrades"):
                body += ["", "## Melhorias\n", "| Estrela | Materiais |", "|---|---|"]
                for up in e["upgrades"]:
                    mats = ", ".join(f"{r['amount']}× {self.link('item', r['itemId'])}" for r in up.get("requires", []))
                    body.append(f"| {up['star']} | {mats} |")
            users = [c for c in self.chars if str(e["id"]) in {str(v) for v in (c.get("equipment") or {}).values()}]
            if users:
                body += ["", f"## Equipamento inicial de ({len(users)})\n"]
                body += [", ".join(self.link("char", c["id"]) for c in users)]
            if refs:
                body += [""] + refs
            self.add(self.link_of[("equip", e["id"])], "\n".join(body) + "\n")

    def build_items(self):
        for i in self.items:
            folder = self.item_folder(i)
            props = {"tipo": "runa" if i.get("isRune") else "item", "id": i["id"], "nome": i["name"],
                     "categoria": folder.split("/")[-1], "tipo_no_jogo": i.get("type") or "",
                     "descricao": i.get("description") or "", "como_obter": i.get("path") or "",
                     "valor_prata": i.get("silverValue"), "valor_exp": i.get("expValue"),
                     "quantidade": i.get("amount"), "atributo": i.get("attributeType"),
                     "sintese_quantidade": i.get("synthesisAmount"), "sintese_prata": i.get("synthesisSilver"),
                     "tags": ["runa" if i.get("isRune") else "item", "item/" + safe(folder.split("/")[-1]).lower()]}
            img, refs = self.gallery("bag_items", i["id"], ["faceItem", "characterItem"])
            body = [frontmatter(props), f"# {i['name']}\n", img]
            if i.get("description"):
                body.append(f"> {i['description']}\n")
            body += ["| | |", "|---|---|", f"| ID | `{i['id']}` |", f"| Categoria | {props['categoria']} |"]
            if i.get("type"):
                body.append(f"| Tipo no jogo | {i['type']} |")
            if i.get("attributeType"):
                body.append(f"| Atributo | {i['attributeType']} |")
            body.append(f"| Como obter | {i.get('path') or '—'} |")
            body.append(f"| Valor | {i.get('silverValue')} prata · {i.get('expValue')} exp |")
            if i.get("synthesisAmount"):
                body.append(f"| Síntese | {i['synthesisAmount']} unidades + {i.get('synthesisSilver')} prata |")
            body.append("")
            if "Frag" in (i.get("tags") or []):
                chars = self.char_by_name.get(i["name"], [])
                if chars:
                    body += ["## Personagem\n"] + [f"- {self.link('char', c['id'])}" for c in chars] + [""]
            if i["id"] in self.used_in:
                body += ["## Usado na melhoria de\n"]
                body += [f"- {self.link('equip', eid)}" for eid in sorted(self.used_in[i['id']], key=lambda x: int(x) if x.isdigit() else 0)]
                body.append("")
            if refs:
                body += refs
            self.add(self.link_of[("item", i["id"])], "\n".join(body) + "\n")

    def build_bijuus(self):
        for b in self.bijuus:
            st = b.get("stats", {})
            props = {"tipo": "bijuu", "id": b["id"], "nome": b["name"], "atributo_principal": b.get("mainAttribute"),
                     "estrelas_base": b.get("baseStar"), "nivel_max": b.get("levelMax"), "stats": st,
                     "furia": b.get("fury") or {}, "skill": b.get("attackSkillId"), "absorcao_ataque": b.get("absorbAtk"),
                     "tags": ["bijuu"]}
            img, refs = self.gallery("bijuus", b["id"], ["arte"])
            f = b.get("fury") or {}
            body = [frontmatter(props), f"# {b['name']}\n", img,
                    "| | |", "|---|---|", f"| ID | {b['id']} |", f"| Atributo principal | {b.get('mainAttribute')} |",
                    f"| Estrelas base | {b.get('baseStar')}★ |", f"| Nível máximo | {b.get('levelMax')} |",
                    f"| Fúria | máx. {f.get('max')} · +{f.get('perAttack')} por ataque · inicial {f.get('initial')} |",
                    f"| Absorção de ataque | {b.get('absorbAtk')} |",
                    f"| Skill | {self.link('skill', b.get('attackSkillId'))} |", "",
                    "## Atributos base\n", "| Atributo | Valor |", "|---|---|"]
            body += [f"| {lab} | {st.get(k)} |" for k, lab in STATS_BIJUU if st.get(k)]
            pets = [k for k, (_, src) in MEU_PET.items() if src == b["name"]]
            if pets:
                body += ["", "## Pet de companhia\n"] + [f"- {self.link('meupet', k)}" for k in pets]
            if not refs:
                body += ["", "> [!warning] Sem imagem extraída\n> Não existe arte deste bijuu nos arquivos do jogo. Ver [[Pendências]]."]
            else:
                body += [""] + refs
            self.add(self.link_of[("bijuu", b["id"])], "\n".join(body) + "\n")

    def build_pets(self):
        for p in self.pets:
            st = p.get("stats", {})
            props = {"tipo": "pet", "id": p["id"], "nome": p["name"], "estrelas_base": p.get("baseStar"),
                     "descricao": p.get("description") or "", "stats": st, "tags": ["pet"]}
            body = [frontmatter(props), f"# {p['name']}\n"]
            if p.get("description"):
                body.append(f"> {p['description']}\n")
            body += ["| | |", "|---|---|", f"| ID | {p['id']} |", f"| Estrelas base | {p.get('baseStar')}★ |",
                     f"| Bônus de velocidade inicial | {st.get('initialSpeedBonus')} |",
                     f"| Velocidade | {st.get('minSpeed')} – {st.get('maxSpeed')} |", "",
                     "Regras de promoção: [[Sistemas/Promoção de Pets|Promoção de Pets]]", "",
                     "> [!warning] Sem imagem extraída\n> A arte dos pets de batalha não existe nos arquivos do jogo. Ver [[Pendências]]."]
            self.add(self.link_of[("pet", p["id"])], "\n".join(body) + "\n")

    def build_meu_pet(self):
        for key, (nome, bijuu) in MEU_PET.items():
            b = next((x for x in self.bijuus if x["name"] == bijuu), None)
            imgs = self.images.get(("meu_pet", key), [])
            props = {"tipo": "pet_companhia", "nome": nome, "bijuu": bijuu, "tags": ["meu-pet"]}
            body = [frontmatter(props), f"# {nome}\n"]
            if imgs:
                body.append(f"![[{imgs[0][1]}|300]]\n")
            body += [f"Pet de companhia da tela **Meu Pet**, versão chibi de {self.link('bijuu', b['id']) if b else bijuu}.\n",
                     "Na tela, o pet ganha um nome, um nível de afinidade (corações) e um contador de dias juntos.\n",
                     f"As peças de animação (corpo, olhos, boca, rabos, chapéus) estão em `assets/` com o prefixo `{key}_`.\n"]
            if imgs:
                body += ["## Referências de imagem\n", "| Variação | Arquivo |", "|---|---|"]
                body += [f"| {lab} | `{path.split('/')[-1]}` |" for lab, path in imgs]
            self.add(self.link_of[("meupet", key)], "\n".join(body) + "\n")

    def build_skills(self):
        for code in self.skill_codes:
            t = self.skill_txt.get(code) or {}
            desc = t.get("description") or ""
            placeholders = re.findall(r"\{(\w+)\}", desc)
            props = {"tipo": "skill", "codigo": code, "nome": t.get("name") or code, "descricao": desc,
                     "valores_pendentes": placeholders, "tags": ["skill"]}
            body = [frontmatter(props), f"# {t.get('name') or code}\n", f"Código no jogo: `{code}`\n"]
            # ícone: o primeiro personagem que usa a skill
            icon = None
            for c, slot in self.skill_users.get(code, []):
                lab = {"special": "skill_especial"}.get(slot, "skill_basica")
                d = dict(self.images.get(("characters", c.get("id")), []))
                if lab in d:
                    icon = d[lab]
                    break
            if icon:
                body.append(f"![[{icon}|96]]\n")
            if desc:
                body.append(f"> {desc}\n")
                if placeholders:
                    body.append("> [!note] Valores numéricos\n> Os campos " + ", ".join(f"`{{{p}}}`" for p in placeholders)
                                + " são preenchidos pelo jogo durante a partida e não puderam ser extraídos. Ver [[Pendências]].\n")
            else:
                body.append("> [!warning] Sem nome/descrição em português nos arquivos do jogo.\n")
                self.pendencias.append(f"Skill sem texto: `{code}`")
            users = self.skill_users.get(code, [])
            if users:
                slots = {"basic1": "Básica 1", "basic2": "Básica 2", "special": "Especial", "passive": "Passiva", "bijuu": "Ataque da bijuu"}
                body += [f"## Usada por ({len(users)})\n", "| Quem | Slot |", "|---|---|"]
                for who, slot in users:
                    kind = "bijuu" if slot == "bijuu" else "char"
                    body.append(f"| {self.link(kind, who['id'])} | {slots.get(slot, slot)} |")
            self.add(self.link_of[("skill", code)], "\n".join(body) + "\n")

    def build_systems(self):
        p = self.promo
        body = [frontmatter({"tipo": "sistema", "nome": "Promoção de Pets", "tags": ["sistema"]}),
                "# Promoção de Pets\n",
                f"- Qualidade de promoção: {p.get('promoteQuality')}",
                f"- Estrelas necessárias: {p.get('requiredStar')}★",
                f"- Velocidade por estrela: 3★ = {p.get('starSpeed3')}, 4★ = {p.get('starSpeed4')}, 5★ = {p.get('starSpeed5')}",
                f"- Escala de precisão: {p.get('precisionScale')} · escala de durabilidade: {p.get('durabilityScale')}",
                f"- Redução de dano máxima: {fmt('x', p.get('maxDamageReduction'))} · buff máximo: {fmt('x', p.get('maxBuff'))}",
                f"- Pedra de promoção: {self.link('item', p.get('promotionStoneItemId'))}", "",
                "## Níveis\n", "| Nível | Velocidade necessária | Custo | Redução de dano | Precisão | Durabilidade |",
                "|---|---|---|---|---|---|"]
        for lv in p.get("levels", []):
            body.append(f"| {lv['level']} | {lv['requiredSpeed']} | {lv['cost']} | {lv['damageReduction']:g} | {lv['precision']:g} | {lv['durability']:g} |")
        extra = {k: v for k, v in p.items() if k not in ("promoteQuality", "requiredStar", "starSpeed3", "starSpeed4", "starSpeed5",
                                                         "precisionScale", "durabilityScale", "maxDamageReduction", "maxBuff",
                                                         "promotionStoneItemId", "levels")}
        if extra:
            body += ["", "## Outros parâmetros\n", "```json", json.dumps(extra, ensure_ascii=False, indent=2), "```"]
        self.add("Sistemas/Promoção de Pets", "\n".join(body) + "\n")

    def build_indexes(self):
        # personagens
        rows = sorted(self.chars, key=lambda c: (ELEMENTOS.get(c.get("elementType"), ""), c["name"]))
        body = [frontmatter({"tipo": "indice", "tags": ["indice"]}), "# Personagens\n",
                f"Total: **{len(self.chars)}**\n",
                "| | Nome | ID | Elemento | ★ | ATQ | DEF | HP | Como obter |", "|---|---|---|---|---|---|---|---|---|"]
        for c in rows:
            d = dict(self.images.get(("characters", c["id"]), []))
            face = next((d[k] for k in sorted(d) if k.startswith("rosto")), None)
            st = c.get("stats", {})
            body.append(f"| {'![[' + face + '|40]]' if face else ''} | {self.link('char', c['id'])} | {c['id']} | "
                        f"{ELEMENTOS.get(c.get('elementType'), '')} | {c.get('baseStar')}–{c.get('maxStars')} | "
                        f"{st.get('attack')} | {st.get('defense')} | {st.get('hp')} | {c.get('path') or '—'} |")
        self.add("Índices/Personagens", "\n".join(body) + "\n")

        body = [frontmatter({"tipo": "indice", "tags": ["indice"]}), "# Equipamentos\n",
                "| | Nome | ID | Tipo | ★ |", "|---|---|---|---|---|"]
        for e in sorted(self.equips, key=lambda e: (e.get("type"), e["name"])):
            d = dict(self.images.get(("equipments", e["id"]), []))
            ic = next((d[k] for k in sorted(d) if k.startswith("rosto")), None)
            body.append(f"| {'![[' + ic + '|40]]' if ic else ''} | {self.link('equip', e['id'])} | {e['id']} | "
                        f"{TIPO_EQUIP.get(e.get('type'), e.get('type'))} | {e.get('baseStar')} |")
        self.add("Índices/Equipamentos", "\n".join(body) + "\n")

        groups = defaultdict(list)
        for i in self.items:
            groups[self.item_folder(i)].append(i)
        body = [frontmatter({"tipo": "indice", "tags": ["indice"]}), "# Itens e Runas\n",
                f"Total: **{len(self.items)}**\n"]
        for folder in sorted(groups):
            body += [f"## {folder.split('/')[-1]} ({len(groups[folder])})\n", "| | Nome | ID | Como obter |", "|---|---|---|---|"]
            for i in sorted(groups[folder], key=lambda x: x["name"]):
                d = dict(self.images.get(("bag_items", i["id"]), []))
                ic = d.get("faceItem")
                body.append(f"| {'![[' + ic + '|32]]' if ic else ''} | {self.link('item', i['id'])} | `{i['id']}` | {i.get('path') or '—'} |")
            body.append("")
        self.add("Índices/Itens e Runas", "\n".join(body) + "\n")

        body = [frontmatter({"tipo": "indice", "tags": ["indice"]}), "# Skills\n",
                "| Skill | Código | Usada por |", "|---|---|---|"]
        for code in self.skill_codes:
            body.append(f"| {self.link('skill', code)} | `{code}` | {len(self.skill_users.get(code, []))} |")
        self.add("Índices/Skills", "\n".join(body) + "\n")

        body = [frontmatter({"tipo": "indice", "tags": ["indice"]}), "# Bijuus e Pets\n", "## Bijuus\n",
                "| Nome | ID | ★ | Nível máx. | Skill |", "|---|---|---|---|---|"]
        for b in self.bijuus:
            body.append(f"| {self.link('bijuu', b['id'])} | {b['id']} | {b.get('baseStar')} | {b.get('levelMax')} | {self.link('skill', b.get('attackSkillId'))} |")
        body += ["", "## Pets de batalha\n", "| Nome | ID | ★ | Velocidade |", "|---|---|---|---|"]
        for p in self.pets:
            s = p.get("stats", {})
            body.append(f"| {self.link('pet', p['id'])} | {p['id']} | {p.get('baseStar')} | {s.get('minSpeed')}–{s.get('maxSpeed')} |")
        body += ["", "## Meu Pet (companhia)\n"] + [f"- {self.link('meupet', k)}" for k in MEU_PET]
        self.add("Índices/Bijuus e Pets", "\n".join(body) + "\n")

    def build_pendencias(self):
        sem = []
        for i in self.items:
            if not self.images.get(("bag_items", i["id"])):
                sem.append(f"- {self.link('item', i['id'])}")
        for e in self.equips:
            if not self.images.get(("equipments", e["id"])):
                sem.append(f"- {self.link('equip', e['id'])}")
        for b in self.bijuus:
            if not self.images.get(("bijuus", b["id"])):
                sem.append(f"- {self.link('bijuu', b['id'])}")
        body = [frontmatter({"tipo": "pendencias", "tags": ["pendencia"]}), "# Pendências\n",
                "O que não pôde ser extraído dos arquivos do jogo e precisa ser completado à mão (capturas de tela ou observação no jogo).\n",
                f"## Sem imagem ({len(sem) + len(self.pets)})\n", *sem,
                f"- Todos os {len(self.pets)} pets de batalha: ver [[Índices/Bijuus e Pets|Bijuus e Pets]]", "",
                "## Valores numéricos das skills\n",
                "As descrições das skills têm campos como `{damage}`, `{heal}` e `{rounds}`. O jogo calcula esses valores durante a partida, "
                "e eles ficam em uma estrutura dos arquivos que não pôde ser lida. Anote os números vistos no jogo.\n",
                "```dataview\nTABLE nome, valores_pendentes AS \"Campos\"\nFROM #skill\nWHERE length(valores_pendentes) > 0\n```\n",
                "## Skills sem texto em português\n", *[f"- {p}" for p in self.pendencias], ""]
        self.add("Pendências", "\n".join(body) + "\n")

    def build_home(self):
        n_img = sum(len(v) for v in self.images.values())
        body = ["# NRL Wiki: mapa de dados\n",
                "Dados extraídos do Ninja Return Legends (pacote `com.QuantumGames.NinjaServidorNaruto`) para popular a wiki.\n",
                "## Conteúdo\n",
                "| Seção | Quantidade | Índice |", "|---|---|---|",
                f"| Personagens | {len(self.chars)} | [[Índices/Personagens|Personagens]] |",
                f"| Equipamentos | {len(self.equips)} | [[Índices/Equipamentos|Equipamentos]] |",
                f"| Itens e runas | {len(self.items)} | [[Índices/Itens e Runas|Itens e Runas]] |",
                f"| Skills | {len(self.skill_codes)} | [[Índices/Skills|Skills]] |",
                f"| Bijuus | {len(self.bijuus)} | [[Índices/Bijuus e Pets|Bijuus e Pets]] |",
                f"| Pets de batalha | {len(self.pets)} | [[Índices/Bijuus e Pets|Bijuus e Pets]] |",
                f"| Meu Pet | {len(MEU_PET)} | [[Índices/Bijuus e Pets|Bijuus e Pets]] |",
                "| Sistemas | 1 | [[Sistemas/Promoção de Pets|Promoção de Pets]] |", "",
                f"Imagens no vault: **{n_img}** (pasta `_img`). O que falta está em [[Pendências]].\n",
                "## Como usar para popular a wiki\n",
                "- Cada nota tem **propriedades** no topo (id, stats, skills...) com os dados brutos, prontos para copiar.",
                "- O corpo da nota tem as mesmas informações em tabelas legíveis e as imagens embutidas.",
                "- A seção **Referências de imagem** de cada nota lista o nome exato dos arquivos para subir na wiki.",
                "- A visão de grafo (Ctrl+G) mostra as ligações: personagem ↔ equipamento ↔ itens de melhoria ↔ skills.",
                "- Com o plugin Dataview, dá para montar tabelas filtradas, por exemplo:\n",
                "```dataview\nTABLE elemento, estrelas_base, stats.attack AS ATQ, stats.hp AS HP\nFROM #personagem\nSORT stats.attack DESC\nLIMIT 20\n```\n",
                "## Arquivos brutos\n",
                "- `_dados/csv` e `_dados/json`: os catálogos completos, para importar direto na wiki.",
                "- `_img/_mapa.csv`: tabela ID → arquivo de imagem dentro do vault.", ""]
        self.add("00 Início", "\n".join(body) + "\n")

    def write(self):
        # limpa o conteúdo gerado, mas mantém a pasta (pode estar aberta no Obsidian)
        # e as configurações do próprio usuário em .obsidian
        self.out.mkdir(parents=True, exist_ok=True)
        for child in self.out.iterdir():
            if child.name == ".obsidian":
                continue
            shutil.rmtree(lp(child)) if child.is_dir() else child.unlink()
        for rel, content in self.notes.items():
            p = self.out / rel
            os.makedirs(lp(p.parent), exist_ok=True)
            with open(lp(p), "w", encoding="utf-8") as f:
                f.write(content)
        os.makedirs(lp(self.out / "_img"), exist_ok=True)
        for src, rel in self.copy_list:
            shutil.copyfile(lp(src), lp(self.out / rel))
        # mapa_imagens com o nome do arquivo dentro do vault
        with open(lp(self.out / "_img" / "_mapa.csv"), "w", encoding="utf-8-sig", newline="") as f:
            w = csv.writer(f)
            w.writerow(["catalogo", "id", "variacao", "arquivo_no_vault"])
            for (cat, oid), imgs in sorted(self.images.items()):
                for lab, path in imgs:
                    w.writerow([cat, oid, lab, path])
        (self.out / "_dados").mkdir()
        shutil.copytree(self.src / "csv", self.out / "_dados" / "csv")
        shutil.copytree(self.src / "json", self.out / "_dados" / "json")
        # configuração mínima do vault (só na primeira vez, para não sobrescrever a do usuário)
        cfg = self.out / ".obsidian"
        if not (cfg / "app.json").exists():
            cfg.mkdir(exist_ok=True)
            (cfg / "app.json").write_text(json.dumps({"attachmentFolderPath": "_img"}), encoding="utf-8")


def main(src, out):
    v = Vault(Path(src), Path(out))
    v.load()
    v.build_chars(); v.build_equips(); v.build_items(); v.build_bijuus(); v.build_pets()
    v.build_meu_pet(); v.build_skills(); v.build_systems(); v.build_indexes(); v.build_pendencias(); v.build_home()
    v.write()
    print(f"{len(v.notes)} notas em {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
