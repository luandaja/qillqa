"""Kantu (cantuta) como árbol de Navidad, solo el árbol, en UNA pieza de corte.
Pisos encajados que se angostan hacia arriba; las cantutas de cada piso cuelgan sobre el de abajo,
separadas por una línea fina de cartón. Un tallo escondido cruza esas líneas y une todo.
Salidas: arbol-kantu.svg (corte), arbol-kantu-mockup.png (beige con negro detrás)
Uso: <venv>/bin/python arbol-kantu.py
"""
import math, subprocess
import numpy as np
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
from shapely import affinity

CX = 0
LINE = 1.0                     # mm: línea de cartón entre pisos
SP = 7.4                        # separación entre cantutas


def bell(x, y, L=6.0):
    """cantuta colgando: tubo que se abre en trompeta, boca con 3 pétalos."""
    t = np.linspace(0, 1, 16)
    hw = 0.6 + 1.6 * t ** 3
    left = [(x - w, y - .8 + (L + .8) * k) for w, k in zip(hw, t)]
    right = [(x + w, y - .8 + (L + .8) * k) for w, k in zip(hw, t)][::-1]
    m = hw[-1]
    lobes = [affinity.scale(Point(x + dx, y + L).buffer(1), m / 3 + .08, .55) for dx in (-2 * m / 3, 0, 2 * m / 3)]
    return unary_union([Polygon(left + right)] + lobes)


def zigzag(y, amp, step, half):
    n = int(half // step) + 2
    pts = [(CX + k * step, y + (amp if k % 2 else -amp)) for k in range(-n, n + 1)]
    return LineString(pts)


def star5(cx, cy, R, r):
    return Polygon([(cx + (R if i % 2 == 0 else r) * math.sin(i * math.pi / 5),
                     cy - (R if i % 2 == 0 else r) * math.cos(i * math.pi / 5)) for i in range(10)])


# pisos: y_arriba, y_abajo, ancho_arriba, ancho_abajo, banda (amplitud, paso)
TIERS = [(25, 39, 2, 22, None),
         (37, 56, 15, 37, (1.5, 3.4)),
         (54, 75, 25, 53, (2.2, 4.6)),
         (73, 96, 35, 70, (2.0, 4.0))]
FRINGE = 6.6 + 1.2                                 # cuánto cuelgan las flores bajo cada piso

pieces, prev = [], None
for k, (yt, yb, wt, wb, band) in enumerate(TIERS):
    body = Polygon([(CX - wt / 2, yt), (CX + wt / 2, yt), (CX + wb / 2, yb), (CX - wb / 2, yb)])
    n = int((wb - 4) // SP) + 1
    x0 = CX - (n - 1) * SP / 2
    tier = unary_union([body] + [bell(x0 + i * SP, yb, 6.6 if i % 2 == n % 2 else 5.2) for i in range(n)])
    if band:                                       # franja de telar en la parte visible del piso
        top_vis = (TIERS[k - 1][1] + FRINGE) if k else yt
        ym = (top_vis + yb) / 2
        amp, st = band
        tier = tier.difference(zigzag(ym, amp, st, wb).buffer(.95, cap_style="flat", join_style="mitre"))
    if prev is not None:                           # el piso de arriba (con sus cantutas) va delante
        tier = tier.difference(prev.buffer(LINE, join_style="round"))
    pieces.append(tier)
    prev = unary_union([body] + [bell(x0 + i * SP, yb, 6.6 if i % 2 == n % 2 else 5.2) for i in range(n)])

star = star5(CX, 15.5, 9.5, 4.0).buffer(.5).buffer(-.5)
trunk = box(CX - 4, 95, CX + 4, 114)
stem = box(CX - 1.3, 18, CX + 1.3, 100)            # cruza las líneas de cartón por el centro: una sola pieza
tree = unary_union(pieces + [star, trunk, stem])
tree = tree.buffer(-.4).buffer(.4)                  # sin astillas
tree = tree.buffer(.2).buffer(-.2)                  # esquinas internas redondeadas
parts = list(getattr(tree, "geoms", [tree]))
for p in sorted(parts, key=lambda p: p.area)[:-1]: print("suelta", [round(v, 1) for v in p.bounds], round(p.area, 1))
tree = max(parts, key=lambda p: p.area) if len(parts) > 1 else tree
tree = Polygon(tree.exterior, [r for r in tree.interiors if Polygon(r).area > 6])   # cartón encerrado chico: se recorta

b = tree.bounds
tree = affinity.translate(tree, -b[0], -b[1])
w, h = b[2] - b[0], b[3] - b[1]


def d_of(p):
    out = []
    for ring in [p.exterior, *p.interiors]:
        out.append("M" + " L".join(f"{x:.3f},{y:.3f}" for x, y in list(ring.coords)[:-1]) + "Z")
    return "".join(out)


d = d_of(tree)
head = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.2f}mm" height="{h:.2f}mm" viewBox="0 0 {w:.3f} {h:.3f}">'
open("arbol-kantu.svg", "w").write(f'{head}\n<path fill="#000" fill-rule="evenodd" d="{d}"/>\n</svg>\n')
pad = 10
mh = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {w + 2 * pad:.3f} {h + 2 * pad:.3f}">'
open("arbol-kantu-mockup.svg", "w").write(f'{mh}<rect x="{-pad}" y="{-pad}" width="{w + 2 * pad}" height="{h + 2 * pad}" fill="#d9c9a8"/>'
                                          f'<path fill="#111" fill-rule="evenodd" d="{d}"/></svg>')
subprocess.run(["rsvg-convert", "-w", "1400", "arbol-kantu-mockup.svg", "-o", "arbol-kantu-mockup.png"], check=True)
print(f"piezas {len(parts)} -> 1, {w:.1f} x {h:.1f} mm, huecos {len(tree.interiors)}")
