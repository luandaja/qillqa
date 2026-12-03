"""Tarjeta Cricut Cutaway R20 (4.25x5.5 in = 108x140 mm), frente beige con recortes; fondo negro.
Kantu (cantuta) como árbol de Navidad, estrella arriba, regalos con franjas de telar, esquinas de telar.
Todo lo dibujado = se recorta (se ve negro). El cartón que queda debe ser UNA sola pieza conectada.
Salidas: tarjeta-andina.svg (corte), tarjeta-andina-mockup.png
Uso: <venv>/bin/python tarjeta-andina.py
"""
import subprocess
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
from shapely import affinity

W, H = 108, 140
CX = W / 2
CUR = ["arbol"]                     # capa actual: cada recorte queda etiquetado con su capa
class Tagged(list):
    def append(self, x): super().append((CUR[0], x))
    def __iadd__(self, xs):
        for x in xs: self.append(x)
        return self
cuts, card_bands = Tagged(), []     # recortes / tiras de cartón (se aplican solo a su propio elemento)

def add(shape, bands=()):
    g = shape.difference(unary_union(list(bands))) if bands else shape
    cuts.append(g.buffer(-.42).buffer(.42))           # apertura: sin astillas ni cuellos finos



def chakana(cx, cy, u):
    """cruz andina escalonada (3 escalones) con hueco central y puentes finos."""
    g = unary_union([box(cx - a * u, cy - b * u, cx + a * u, cy + b * u)
                     for a, b in ((1, 4), (2, 3), (3, 2), (4, 1))])
    hole = Point(cx, cy).buffer(1.1 * u)
    bridges = unary_union([box(cx - 0.65, cy - 5 * u, cx + 0.65, cy + 5 * u),
                           box(cx - 5 * u, cy - 0.65, cx + 5 * u, cy + 0.65)])
    return g.difference(hole).difference(bridges)


def star8(cx, cy, r):
    """estrella andina de 8 puntas (cuadrado + cuadrado girado)."""
    s = box(cx - r * .62, cy - r * .62, cx + r * .62, cy + r * .62)
    return unary_union([s, affinity.rotate(s, 45, (cx, cy))])


def bell(x, y, L=6.0):
    """flor de cantuta colgando: tubo largo que se abre en trompeta, boca con 3 pétalos planos."""
    import numpy as np
    t = np.linspace(0, 1, 16)
    hw = 0.55 + 2.0 * t ** 3
    left = [(x - w, y - .8 + (L + .8) * k) for w, k in zip(hw, t)]
    right = [(x + w, y - .8 + (L + .8) * k) for w, k in zip(hw, t)][::-1]
    m = hw[-1]
    lobes = [affinity.scale(Point(x + dx, y + L).buffer(1), m / 3 + .08, .55) for dx in (-2 * m / 3, 0, 2 * m / 3)]
    return unary_union([Polygon(left + right)] + lobes)


def zigzag(y, amp, step, x0=None, x1=W + 5):
    if x0 is None:                                   # simétrico respecto al centro
        n0 = int((CX + 5) // step) // 2 * 2; x0 = CX - n0 * step
    pts, k, x = [], 0, x0
    while x <= x1:
        pts.append((x, y + (amp if k % 2 else -amp))); x += step; k += 1
    return LineString(pts)


def steps(y, h, step, x0=None, x1=W + 5):
    n0 = int((CX + 5) // step) // 2 * 2
    x0 = CX - step / 2 - n0 * step if x0 is None else x0
    pts, x, up = [], x0, True
    while x <= x1:
        yy = y - h / 2 if up else y + h / 2
        pts += [(x, yy), (x + step, yy)]; x += step; up = not up
    return LineString(pts)


# ---- árbol: 4 pisos, cada uno con su fila de cantutas colgando
# geometría del árbol: 4 pisos iguales en alto y separación; todos con el MISMO ángulo de lado.
# las esquinas de abajo caen en la recta exterior y las de arriba en una recta paralela hacia adentro.
Y0, HT, PER = 28, 10.5, 20                   # arriba del 1er piso, alto de cada piso, paso entre pisos
HB, TIP, STEP = 33, .75, 6                   # medio ancho de la base, medio ancho de la punta, escalón
s_out = (HB - TIP - STEP) / (Y0 + 3 * PER + HT - Y0)      # pendiente de la recta exterior
YA = Y0 - (TIP + STEP) / s_out
outer = lambda y: s_out * (y - YA)
BANDS = [None, "zig", "zig2", "grada"]
TIERS = [(Y0 + k * PER, Y0 + k * PER + HT, 2 * max(TIP, outer(Y0 + k * PER) - STEP), 2 * outer(Y0 + k * PER + HT), BANDS[k])
         for k in range(4)]
SP = 6.2                                   # separación entre cantutas
for yt, yb, wt, wb, band in TIERS:
    t = Polygon([(CX - wt / 2, yt), (CX + wt / 2, yt), (CX + wb / 2, yb), (CX - wb / 2, yb)])
    n = int((wb - 3) // SP) + 1
    x0 = CX - (n - 1) * SP / 2
    t = unary_union([t] + [bell(x0 + i * SP, yb, 6.6 if int(abs(i - (n - 1) / 2)) % 2 == 0 else 5.0) for i in range(n)
                          if not (yb == TIERS[-1][1] and abs(x0 + i * SP - CX) < 8.5)])   # racimo; sin flor donde nace el tronco
    ym = (yt + yb) / 2 + 0.5
    bands = []
    if band == "zig":
        bands.append(zigzag(ym, 1.6, 3.4).buffer(1.0, cap_style="flat", join_style="mitre"))
    elif band == "zig2":                                  # zigzag ancho: pocas piezas grandes
        bands.append(zigzag(ym, 2.4, 4.8).buffer(1.0, cap_style="flat", join_style="mitre"))
    elif band == "grada":
        bands.append(steps(ym, 3.4, 5.0).buffer(.9, cap_style="flat", join_style="mitre"))
    add(t, bands)

def star5(cx, cy, R, r):
    import math
    return Polygon([(cx + (R if i % 2 == 0 else r) * math.sin(i * math.pi / 5),
                     cy - (R if i % 2 == 0 else r) * math.cos(i * math.pi / 5)) for i in range(10)])


CUR[0] = "estrella"
cuts.append(star5(CX, 18.5, 9.2, 3.9).buffer(.5).buffer(-.5))     # estrella de punta
CUR[0] = "arbol"
cuts.append(box(CX - 4, TIERS[-1][1] - 2, CX + 4, 125))     # tronco: nace del último piso


# ---- regalos con franjas de telar (tiras de cartón que cruzan la caja de lado a lado)
def gift(x0, y0, x1, y1, bow=True):
    card_bands = []
    h = y1 - y0; xm = (x0 + x1) / 2
    # una franja de telar en zigzag de lado a lado (cajas en 4 piezas grandes)
    half = (x1 - x0) / 2; k = max(2, round(half / 4.5)); st = half / k     # simétrico: la cinta cae en un vértice
    z = zigzag(y0 + h * .55, 2.0, st, x0 - st * 2, x1 + st * 2)
    card_bands.append(z.buffer(.95, cap_style="flat", join_style="mitre"))
    card_bands.append(box(xm - .9, y0 - 0.01, xm + .9, y1 + 1))            # cinta vertical
    add(box(x0, y0, x1, y1), card_bands)
    if bow:
        for s in (-1, 1):
            loop = Polygon([(xm, y0 - .3), (xm + s * 4.2, y0 - 4.2), (xm + s * 5.2, y0 - 1.6), (xm + s * 3.6, y0 - .3)])
            cuts.append(loop.buffer(.6).buffer(-.3))
        cuts.append(Point(xm, y0 - 1).buffer(1.4))


def gift_rombos(x0, y0, x1, y1):
    """caja con tapa (cinta y moño de lazos redondos) y un rombo andino grande en el cuerpo."""
    xm = (x0 + x1) / 2; yl = y0 + 3.6
    add(box(x0 - 1, y0, x1 + 1, yl), [box(xm - .9, y0 - 1, xm + .9, yl + 1)])           # tapa
    yb = yl + 1.5                                                                       # rendija tapa/caja
    ring = LineString([(xm, yb - .6), (x1 + .6, (yb + y1) / 2), (xm, y1 + .6), (x0 - .6, (yb + y1) / 2), (xm, yb - .6)])
    add(box(x0, yb, x1, y1), [ring.buffer(.65, join_style="mitre")])
    for dx in (-2.7, 2.7):                                                              # lazos redondos
        cuts.append(Point(xm + dx, y0 - 2.3).buffer(2.3))
    cuts.append(Point(xm, y0 - 1.2).buffer(1.5))


CUR[0] = "regalo-telar"
gift(28.5, 112.5, 47.5, 126.5)                 # izquierda: franja de telar en zigzag, moño en V
CUR[0] = "regalo-rombo"
gift_rombos(60.5, 114.5, 79.5, 126.5)          # derecha: tapa, rombo andino, moño redondo

# ---- marco rectangular elegante: línea fina con esquinas cóncavas y rombitos en los cortes (puentes)
M, R0, OFF = 6.5, 5.0, 2.3                      # margen, radio de la esquina cóncava, separación entre líneas
def frame_ring(inset, w, r):
    p = box(M + inset, M + inset, W - M - inset, H - M - inset)
    for cx, cy in ((M, M), (W - M, M), (M, H - M), (W - M, H - M)):
        p = p.difference(Point(cx, cy).buffer(r, 64))
    return p.exterior.buffer(w / 2, join_style="mitre")

lines = frame_ring(OFF + .4, 1.0, R0 + OFF + .4)          # una sola línea (la de adentro)
mid = M + OFF + .4                                # eje de la línea
def rombo(x, y, r=1.9):
    return affinity.rotate(box(x - r / 1.414, y - r / 1.414, x + r / 1.414, y + r / 1.414), 45, (x, y))
ORN = [(CX - 13.5, mid), (CX + 13.5, mid), (CX, H - mid), (mid, H / 2), (W - mid, H / 2)]
gaps = [box(CX - 15.8, M - 1, CX + 15.8, M + OFF + 2)] + [rombo(x, y).buffer(1.6) for x, y in ORN[2:]]
lines = lines.difference(unary_union(gaps))
CUR[0] = "marco"
cuts.append(lines)
cuts += [rombo(x, y) for x, y in ORN]

# ---- cielo: estrellas regulares grandes y una luna
CUR[0] = "estrellas"
for x, y, R in ((20, 44, 5.0), (18.5, 75, 5.3), (89.5, 76, 5.3), (17, 91, 4.3), (91, 91, 4.3)):
    cuts.append(star5(x, y, R, R * .42).buffer(.4).buffer(-.4))
moon = Point(89, 44).buffer(6.2).difference(Point(91.6, 42.2).buffer(5.2))     # luna creciente
CUR[0] = "luna"
cuts.append(moon.buffer(-.42).buffer(.42))

cut = unary_union([g for _, g in cuts])
cut = unary_union([Polygon(p.exterior, [r for r in p.interiors if Polygon(r).area > 3])     # cartón encerrado chico: se recorta
                   for p in getattr(cut, "geoms", [cut])])
cut = unary_union([p for p in getattr(cut, "geoms", [cut]) if p.area > 6 and not p.buffer(-.4).is_empty])   # sin pedacitos ni astillas
cut = cut.buffer(.25, join_style="round").buffer(-.25, join_style="round")    # redondear esquinas internas
cut = cut.buffer(-.15, join_style="round").buffer(.15, join_style="round")    # y las puntas
cut = unary_union([Polygon(p.exterior, [r for r in p.interiors if Polygon(r).area > 3])
                   for p in getattr(cut, "geoms", [cut])])


def d_of(geom):
    out = []
    polys = getattr(geom, "geoms", [geom])
    for p in polys:
        for ring in [p.exterior, *p.interiors]:
            pts = list(ring.coords)
            out.append("M" + " L".join(f"{x:.3f},{y:.3f}" for x, y in pts[:-1]) + "Z")
    return "".join(out)


d = d_of(cut)
head = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}mm" height="{H}mm" viewBox="0 0 {W} {H}">'
open("tarjeta-andina.svg", "w").write(f'{head}\n<path fill="#000" fill-rule="evenodd" d="{d}"/>\n</svg>\n')
open("tarjeta-andina-mockup.svg", "w").write(
    f'{head}<rect width="{W}" height="{H}" fill="#d9c9a8"/><path fill="#111" fill-rule="evenodd" d="{d}"/></svg>')
subprocess.run(["rsvg-convert", "-w", "1620", "tarjeta-andina-mockup.svg", "-o", "tarjeta-andina-mockup.png"], check=True)
b = cut.bounds
print(f"piezas de recorte {len(getattr(cut, 'geoms', [cut]))}, caja {b[0]:.1f},{b[1]:.1f}–{b[2]:.1f},{b[3]:.1f} "
      f"({b[2]-b[0]:.1f} x {b[3]-b[1]:.1f} mm)")


# ---- versión con capas (para qillqa, Affinity y Cricut): cada pieza va a la capa con la que más se solapa
import os
LAYERS = {"estrella": "Estrella", "arbol": "Árbol de kantu", "regalo-telar": "Regalo de telar",
          "regalo-rombo": "Regalo con rombo", "estrellas": "Estrellas", "luna": "Luna", "marco": "Marco"}
raw = {k: unary_union([g for n, g in cuts if n == k]) for k in LAYERS}
pieces = {k: [] for k in LAYERS}
for p in getattr(cut, "geoms", [cut]):
    k = max(LAYERS, key=lambda n: p.intersection(raw[n].buffer(.5)).area)
    pieces[k].append(p)
groups = "".join(
    f'<g id="{k}" data-label="{LAYERS[k]}"><path fill="#000" fill-rule="evenodd" d="{d_of(unary_union(v))}"/></g>'
    for k, v in pieces.items() if v)
OUT_DIR = os.environ.get("QILLQA_DESIGNS")
if OUT_DIR:
    open(os.path.join(OUT_DIR, "tarjeta-andina.svg"), "w").write(f"{head}{groups}</svg>\n")
    print("capas:", {k: len(v) for k, v in pieces.items()})
