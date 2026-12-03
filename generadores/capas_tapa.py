"""Versión con capas de la tapa de adviento (para qillqa, Affinity y Cricut).
Lee tapa-cricut.svg (un path por sector) y separa cada contorno en su capa por posición:
guirnaldas, corazón, escenas y marcos de despeje. Los textos <Wallata> y "Te Amo" salen como
<text> editable (la web los convierte a curvas para Cricut).
Uso: QILLQA_DESIGNS=<carpeta> python capas_tapa.py
"""
import os, re
from html import escape

src = open("tapa-cricut.svg").read()


def subpaths(d):
    """parte un d absoluto (M L H V C Q Z, como lo escribe fontTools) en subtrazos con su caja."""
    out = []
    for sp in re.findall(r"M[^M]*", d):
        xs, ys, x, y = [], [], 0.0, 0.0
        for cmd, args in re.findall(r"([MLHVCQZ])([^MLHVCQZ]*)", sp):
            n = list(map(float, re.findall(r"-?\d*\.?\d+(?:e-?\d+)?", args)))
            if cmd == "H":
                for v in n: x = v; xs.append(x); ys.append(y)
            elif cmd == "V":
                for v in n: y = v; xs.append(x); ys.append(y)
            elif cmd in "MLCQ":
                for i in range(0, len(n) - 1, 2):
                    x, y = n[i], n[i + 1]; xs.append(x); ys.append(y)
        out.append((sp, min(xs), min(ys), max(xs), max(ys)))
    return out


def d_of(group, part):
    return re.search(rf'id="{group}-{part}"[^>]* d="([^"]+)"', src).group(1)


layers = {k: [] for k in ("guirnalda-wallata", "texto-wallata", "guirnalda-amor", "texto-te-amo", "corazon",
                          "escena-cusco", "escena-lima")}
for sp, x0, y0, x1, y1 in subpaths(d_of("wallata", "diseno")):
    layers["texto-wallata" if (y0 + y1) / 2 > 52 else "guirnalda-wallata"].append((sp, x0, y0, x1, y1))
amo = subpaths(d_of("te-amo", "diseno"))
for sp, x0, y0, x1, y1 in amo:
    if (y0 + y1) / 2 <= 52:
        layers["guirnalda-amor"].append((sp, x0, y0, x1, y1))
    else:
        layers["texto-te-amo"].append((sp, x0, y0, x1, y1))
# el corazón es el contorno grande más a la derecha de la franja del texto
heart = max(layers["texto-te-amo"], key=lambda t: t[3])
layers["corazon"] = [t for t in layers["texto-te-amo"] if t[1] >= heart[1] - .5]
layers["texto-te-amo"] = [t for t in layers["texto-te-amo"] if t[1] < heart[1] - .5]
layers["escena-cusco"] = subpaths(d_of("cusco", "diseno"))
layers["escena-lima"] = subpaths(d_of("lima", "diseno"))


def box_of(items):
    return (min(t[1] for t in items), min(t[2] for t in items), max(t[3] for t in items), max(t[4] for t in items))


LABELS = {"guirnalda-wallata": "Guirnalda con moño y campanas", "texto-wallata": "Texto <Wallata>",
          "guirnalda-amor": "Guirnalda de muérdago y corazones", "texto-te-amo": "Texto Te Amo", "corazon": "Corazón",
          "escena-cusco": "Escena del Cusco", "escena-lima": "Escena de Lima", "marcos": "Marcos de despeje"}
TEXT = {"texto-wallata": "<Wallata>", "texto-te-amo": "Te Amo"}
parts = []
for k, items in layers.items():
    if k in TEXT:
        x0, y0, x1, y1 = box_of(items)
        size = 18.9
        parts.append(f'<g id="{k}" data-label="{escape(LABELS[k])}"><text x="{(x0 + x1) / 2:.2f}" y="{y1:.2f}" '
                     f'font-family="JetBrains Mono" font-weight="700" font-size="{size}" text-anchor="middle" '
                     f'data-fit-width="{x1 - x0:.2f}" fill="#000">{TEXT[k].replace("<", "&lt;").replace(">", "&gt;")}</text></g>')
        print(k, f"caja {x0:.1f},{y0:.1f}–{x1:.1f},{y1:.1f}")
    else:
        parts.append(f'<g id="{k}" data-label="{escape(LABELS[k])}"><path fill="#000" fill-rule="nonzero" d="{"".join(t[0] for t in items)}"/></g>')
marcos = "".join(re.search(rf'<path id="{g}-marco"[^>]*/>', src).group(0).replace("#222", "#000").replace(f'id="{g}-marco" ', "")
                 for g in ("wallata", "te-amo", "cusco", "lima"))
parts.append(f'<g id="marcos" data-label="{escape(LABELS["marcos"])}">{marcos}</g>')
head = '<svg xmlns="http://www.w3.org/2000/svg" width="300mm" height="180mm" viewBox="0 0 300 180">'
out = os.environ.get("QILLQA_DESIGNS", ".")
open(os.path.join(out, "tapa-adviento.svg"), "w").write(head + "".join(parts) + "</svg>\n")
print({k: len(v) for k, v in layers.items()})
