// De un camino real a una línea que se puede cortar: medir, reducir, suavizar y dibujar. Solo cuentas.
import type { Calculada, DatosRuta, DibujoRuta } from './tipos';

export type Pt = readonly [x: number, y: number];
/** Grados. */
export type Geo = readonly [lat: number, lon: number];

/** El trazo comprimido que mandan los servicios de rutas («polyline», 5 decimales). */
export function descomprimir(s: string): Geo[] {
  const out: Geo[] = [];
  let i = 0, lat = 0, lon = 0;
  const next = () => {
    let r = 0, shift = 0, b: number;
    do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << shift; shift += 5; } while (b >= 32);
    return r & 1 ? ~(r >> 1) : r >> 1;
  };
  while (i < s.length) { lat += next(); lon += next(); out.push([lat / 1e5, lon / 1e5]); }
  return out;
}

const RAD = Math.PI / 180;
/** Metros en línea recta entre dos lugares. */
export function metros([a, b]: Geo, [c, d]: Geo) {
  const s = Math.sin(((c - a) * RAD) / 2) ** 2 + Math.cos(a * RAD) * Math.cos(c * RAD) * Math.sin(((d - b) * RAD) / 2) ** 2;
  return 12_742_000 * Math.asin(Math.min(1, Math.sqrt(s)));
}

/** Largo recorrido hasta cada punto. */
function sumas<P>(pts: readonly P[], dist: (a: P, b: P) => number) {
  const out = [0];
  for (let i = 1; i < pts.length; i++) out.push(out[i - 1] + dist(pts[i - 1], pts[i]));
  return out;
}
/** El punto a `f` (0–1) del camino. */
function en(pts: readonly Pt[], largo: number[], f: number): Pt {
  const want = f * largo[largo.length - 1];
  let lo = 0, hi = largo.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (largo[m] <= want) lo = m; else hi = m; }
  const t = largo[hi] > largo[lo] ? (want - largo[lo]) / (largo[hi] - largo[lo]) : 0;
  return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t];
}
const recta = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** `n` puntos del camino a distancias iguales, entre las fracciones `a` y `b`. */
export function muestras(camino: readonly Geo[], n: number, a = 0, b = 1): Geo[] {
  const largo = sumas(camino, metros);
  return Array.from({ length: n }, (_, i) => en(camino, largo, a + ((b - a) * i) / (n - 1)));
}

/** Quita los puntos que se apartan menos de `tol` de la recta. Conserva los dos extremos. */
export function aligerar(pts: readonly Pt[], tol: number): Pt[] {
  if (pts.length < 3) return [...pts];
  const keep = new Uint8Array(pts.length), stack: [number, number][] = [[0, pts.length - 1]];
  keep[0] = keep[pts.length - 1] = 1;
  while (stack.length) {
    const [a, b] = stack.pop()!, [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, l = dx * dx + dy * dy;
    let worst = tol, at = -1;
    for (let i = a + 1; i < b; i++) {
      const t = l ? Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / l)) : 0;
      const d = Math.hypot(pts[i][0] - ax - t * dx, pts[i][1] - ay - t * dy);
      if (d > worst) { worst = d; at = i; }
    }
    if (at > 0) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

/** Cuántos puntos de la planta y del perfil se guardan: de sobra para una luneta, y caben en un enlace. */
export const GUARDA = { planta: 160, perfil: 121 };
/** El camino visto desde arriba, en enteros y con pocos puntos (`Calculada.planta`). */
export function plantaDe(camino: readonly Geo[]): number[] {
  const lats = camino.map((p) => p[0]), [sur, norte] = minmax(lats), mid = Math.cos(((sur + norte) / 2) * RAD), lon0 = camino[0][1];
  // al cruzar el meridiano 180 la longitud salta: se sigue de largo
  const flat = camino.map(([lat, lon]): Pt => [(((lon - lon0 + 540) % 360) - 180) * mid, -lat]);
  const [x0, x1] = minmax(flat.map((p) => p[0])), [y0, y1] = minmax(flat.map((p) => p[1])), k = 1000 / Math.max(x1 - x0, y1 - y0, 1e-9);
  const unit = flat.map(([x, y]): Pt => [(x - x0) * k, (y - y0) * k]);
  let tol = 1, out = aligerar(unit, tol);
  while (out.length > GUARDA.planta) out = aligerar(unit, (tol *= 1.3));
  return out.flatMap(([x, y]) => [Math.round(x), Math.round(y)]);
}
const minmax = (v: readonly number[]) => v.reduce<[number, number]>(([a, b], x) => [Math.min(a, x), Math.max(b, x)], [Infinity, -Infinity]);

/* ---------- la ruta genérica ---------- */

const GENERICA = {
  /** Una ese larga que sube de izquierda a derecha, con dos curvas cerradas. */
  planta: [[0, 1000], [210, 1000], [330, 930], [350, 800], [270, 690], [240, 570], [330, 470], [500, 460], [660, 440], [740, 340], [690, 220], [690, 100], [790, 10], [1000, 0]] as Pt[],
  /** Baja, trepa a un abra y cae: un perfil de sierra sin nombre. */
  perfil: [40, 44, 45, 41, 33, 25, 20, 22, 31, 45, 60, 76, 90, 98, 100, 95, 84, 70, 58, 52, 50, 43, 30, 17, 8, 3, 0],
};

/* ---------- el dibujo ---------- */

export interface Trazo { d: string; /** Los puntos de la línea ya dibujada, en mm desde el centro. */ linea: Pt[]; inicio: Pt; fin: Pt; cima: Pt }
export interface Trazar { w: number; h: number; /** Grosor de la línea, en mm. */ grosor: number; /** Lo más fino que aguanta la técnica (línea o hueco), en mm. */ minimo: number; puntas?: boolean }

/** Radio de los puntos de salida y llegada, en grosores de línea. */
export const PUNTA = 1.15;

export const tienePerfil = (d: DatosRuta) => d.modo === 'generica' || Boolean(d.calculada?.perfil);

/** La ruta dentro de una caja de `w × h` mm centrada en el origen: la planta guarda su proporción; el perfil la llena. */
export function trazar(datos: DatosRuta, dibujo: DibujoRuta, o: Trazar): Trazo {
  const c = datos.modo === 'calculada' ? datos.calculada : undefined;
  // los puntos sobresalen de la línea: se les hace sitio
  const borde = o.puntas ? o.grosor * (PUNTA - 0.5) : 0, w = Math.max(o.w - 2 * borde, o.grosor), h = Math.max(o.h - 2 * borde, o.grosor);
  return dibujo === 'perfil' && (!c || c.perfil) ? perfil(c?.perfil ?? GENERICA.perfil, !c, w, h, o) : planta(c, w, h, o);
}

function planta(c: Calculada | undefined, w: number, h: number, o: Trazar): Trazo {
  const raw = c ? pares(c.planta) : GENERICA.planta, [x0, x1] = minmax(raw.map((p) => p[0])), [y0, y1] = minmax(raw.map((p) => p[1]));
  const W = Math.max(x1 - x0, 1), H = Math.max(y1 - y0, 1), k = Math.min(w / W, h / H), kx = c ? k : w / W, ky = c ? k : h / H;
  const pts = raw.map(([x, y]): Pt => [(x - (x0 + x1) / 2) * kx, (y - (y0 + y1) / 2) * ky]);
  // una curva más cerrada que la línea se haría un grumo: se suaviza hasta que entre tramo y tramo quede un hueco cortable
  // (un camino que de verdad se cruza a sí mismo no se separa nunca: ahí basta con suavizarlo un poco)
  const tries = [0.6, 0.85, 1.2, 1.7, 2.4, 3.4, 4.8].map((k) => k * o.grosor);
  const line = suave(pts, tries.find((s) => !apretada(suave(pts, s, o.grosor), o.grosor, o.minimo)) ?? tries[2], o.grosor);
  const alto = c?.perfil ? c.perfil.indexOf(Math.max(...c.perfil)) / (c.perfil.length - 1) : 0.5;
  return cerrar(line, o, en(line, sumas(line, recta), alto));
}

/** Desniveles menores que esto se dibujan a su proporción: una ruta llana no debe parecer una cordillera. */
const LLANO = 300;
function perfil(alturas: number[], libre: boolean, w: number, h: number, o: Trazar): Trazo {
  const [lo, hi] = minmax(alturas), span = hi - lo, tall = h * (libre ? 1 : Math.min(1, Math.max(0.12, span / LLANO)));
  const n = Math.max(40, Math.min(240, Math.round(w / Math.max(o.grosor * 0.5, 0.2))));
  const puntos = alturas.map((a, j): Pt => [j, a]), largo = alturas.map((_, j) => j), crudo = Array.from({ length: n }, (_, i) => en(puntos, largo, i / (n - 1))[1]);
  // los dientes más angostos que la línea no se ven ni se cortan; después se devuelve a su alto
  const s = gauss(crudo, (Math.max(o.grosor * 0.55, o.minimo) / w) * n), [a, b] = minmax(s);
  const line = s.map((v, i): Pt => [(i / (n - 1) - 0.5) * w, b > a ? (0.5 - (v - a) / (b - a)) * tall : 0]);
  return cerrar(line, o, line.reduce((m, p) => (p[1] < m[1] ? p : m)));
}

function cerrar(line: Pt[], o: Trazar, cima: Pt): Trazo {
  const pts = aligerar(line, Math.max(o.grosor * 0.04, 0.03)), inicio = line[0], fin = line[line.length - 1];
  const puntas = o.puntas ? [inicio, fin].map((p) => bolita(p, o.grosor)).join('') : '';
  return { d: curva(pts) + puntas, linea: line, inicio, fin, cima };
}

const n = (v: number) => String(Math.round(v * 100) / 100 || 0);
/** Curva que pasa por el medio de cada tramo: sin esquinas. */
function curva(p: readonly Pt[]) {
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    const end = i === p.length - 2 ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
    d += `Q${n(p[i][0])} ${n(p[i][1])} ${n(end[0])} ${n(end[1])}`;
  }
  return p.length < 3 ? `${d}L${n(p[p.length - 1][0])} ${n(p[p.length - 1][1])}` : d;
}
/** Un punto lleno hecho solo con línea: un aro que el grosor termina de tapar. Así va en la misma capa y con el mismo color. */
function bolita([x, y]: Pt, grosor: number) {
  const r = grosor * (PUNTA - 0.5), k = n(r), across = n(2 * r);
  return `M${n(x - r)} ${n(y)}a${k} ${k} 0 1 1 ${across} 0a${k} ${k} 0 1 1 ${n(-2 * r)} 0ZM${n(x - r)} ${n(y)}h${across}`;
}

/** Media móvil con campana; los extremos se quedan donde están. */
function gauss(v: readonly number[], sigma: number) {
  if (sigma < 0.3) return [...v];
  const R = Math.ceil(sigma * 3), last = v.length - 1, w = Array.from({ length: R + 1 }, (_, i) => Math.exp(-(i * i) / (2 * sigma * sigma)));
  // fuera del camino se sigue en espejo alrededor del extremo: la salida y la llegada no se mueven
  const at = (i: number) => (i < 0 ? 2 * v[0] - v[Math.min(last, -i)] : i > last ? 2 * v[last] - v[Math.max(0, 2 * last - i)] : v[i]);
  return v.map((_, i) => { let s = w[0] * v[i], t = w[0]; for (let j = 1; j <= R; j++) { s += w[j] * (at(i - j) + at(i + j)); t += 2 * w[j]; } return s / t; });
}
function suave(pts: readonly Pt[], sigma: number, grosor: number): Pt[] {
  const largo = sumas(pts, recta), total = largo[largo.length - 1];
  // todos los puntos en el mismo sitio: no hay camino que suavizar
  if (!(total > 0)) return [...pts];
  const n = Math.max(8, Math.min(500, Math.round(total / Math.max(grosor * 0.35, 0.15))));
  const even = Array.from({ length: n }, (_, i) => en(pts, largo, i / (n - 1))), // en un camino diminuto la campana sería de millones de puntos: más ancha que el camino no cambia nada
    s = Math.min((sigma / total) * (n - 1), n);
  const xs = gauss(even.map((p) => p[0]), s), ys = gauss(even.map((p) => p[1]), s);
  return xs.map((x, i): Pt => [x, ys[i]]);
}
/** ¿Hay dos tramos tan juntos que entre ellos no queda un hueco que se pueda cortar? */
export function apretada(line: readonly Pt[], grosor: number, minimo: number) {
  const largo = sumas(line, recta), near = grosor + minimo;
  for (let i = 0; i < line.length; i++) for (let j = i + 1; j < line.length; j++) {
    // los vecinos por el camino siempre están cerca
    if (largo[j] - largo[i] > near * 2.2 && recta(line[i], line[j]) < near) return true;
  }
  return false;
}
const pares = (v: readonly number[]) => Array.from({ length: Math.floor(v.length / 2) }, (_, i): Pt => [v[i * 2], v[i * 2 + 1]]);
