"""Lista tipos de objeto dentro dos asset bundles do tar do UnityCache.

Uso: python -I tools/survey_bundles.py raw/uc.tar
"""
import collections
import sys
import tarfile

import UnityPy

types = collections.Counter()
names = collections.defaultdict(list)
errors = 0
with tarfile.open(sys.argv[1]) as tar:
    for m in tar:
        if not m.name.endswith("__data"):
            continue
        data = tar.extractfile(m).read()
        try:
            env = UnityPy.load(data)
        except Exception:
            errors += 1
            continue
        for obj in env.objects:
            t = obj.type.name
            types[t] += 1
            if t in ("Sprite", "Texture2D", "TextAsset", "AudioClip") and len(names[t]) < 15:
                try:
                    names[t].append(obj.peek_name())
                except Exception:
                    pass
print("erros:", errors)
for t, n in types.most_common():
    print(f"{n:6} {t}")
for t, ns in names.items():
    print(t, ns)
