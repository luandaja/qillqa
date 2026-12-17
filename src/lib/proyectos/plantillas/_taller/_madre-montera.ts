import { azar, cada, curva, n, pincelada, poly, type Nodo, type Pt } from './_b';
import { ligero } from '../lugares/_retablo';
// Montera cusqueña (Chinchero, Písac): un plato de fieltro forrado en terciopelo, casi plano que no se levanta: cae apenas a los lados;
// al centro la copa baja con cintas cruzadas; en el canto, la cinta tejida (golón) y los flecos de lana que cuelgan delante.
// Todo en medidas de medio ancho = 1; `m` lo lleva a su sitio.
const raiz = (t: number) => Math.sqrt(Math.max(0, 1 - t * t));
const SUBE = -0.05;
const T = (a: number, b: number, k: number) => cada(k + 1, (i) => a + ((b - a) * i) / k);
export const montera = (x: number, y: number, a: number, rot = 0, PB = 0.27) => {
  /** Borde de adelante (s=1) y de atrás (s=-1) del plato, achicado `k`. `PB`: qué tanto se ve el plato por arriba. */
  const borde = (t: number, s: 1 | -1, k = 1): Pt => [t * k, s * PB * k * raiz(t) - SUBE * Math.abs(t * k) ** 2.4];
  const g = (rot * Math.PI) / 180, c = Math.cos(g) * a, q = Math.sin(g) * a, m = ([u, v]: Pt): Pt => [x + u * c - v * q, y + u * q + v * c];
  const P = (p: Pt[]) => poly(p.map(m)), C = (p: Nodo[]) => curva(p.map(([u, v, e]): Nodo => { const [X, Y] = m([u, v]); return e ? [X, Y, 1] : [X, Y]; }));
  const anillo = (k: number): Pt[] => [...T(-1, 1, 30).map((t) => borde(Math.sin((t * Math.PI) / 2), -1, k)), ...T(1, -1, 30).slice(1, -1).map((t) => borde(Math.sin((t * Math.PI) / 2), 1, k))];
  /** Franja del canto de adelante: baja `h0`..`h1` desde el borde. */
  const tira = (h0: number, h1: number, t0 = -1, t1 = 1): Pt[] => { const f = (t: number) => Math.sin((t * Math.PI) / 2), h = (t: number, v: number): Pt => { const [u, w] = borde(f(t), 1); return [u * (1 - v * 0.12), w + v * (0.25 + 0.75 * raiz(f(t)))]; }; return [...T(t0, t1, 34).map((t) => h(t, h0)), ...T(t1, t0, 34).map((t) => h(t, h1))]; };
  const en = (t: number, v: number): Pt => { const f = Math.sin((t * Math.PI) / 2), [u, w] = borde(f, 1); return [u * (1 - v * 0.12), w + v * (0.25 + 0.75 * raiz(f))]; };
  // la copa: baja, de techo casi plano
  const f = PB / 0.27, COPA: Nodo[] = [[-0.44, 0.03 * f, 1], [-0.415, -0.1 * f - 0.03], [-0.29, -0.16 * f - 0.05], [0, -0.18 * f - 0.06], [0.29, -0.16 * f - 0.05], [0.415, -0.1 * f - 0.03], [0.44, 0.03 * f, 1], [0.25, 0.1 * f], [0, 0.125 * f], [-0.25, 0.1 * f]];
  // las dos cintas cruzadas sobre la copa, como una sola X (para calarla)
  const X = (g: number): Nodo[] => { const a0 = -0.13 * f - 0.05, b0 = 0.07 * f, mid = (a0 + b0) / 2 - 0.012, r = g * 1.9; return [[-0.29, a0, 1], [0, mid - g, 1], [0.29, a0, 1], [0.35, a0 + g, 1], [r, mid, 1], [0.35, b0 - g, 1], [0.29, b0, 1], [0, mid + g, 1], [-0.29, b0, 1], [-0.35, b0 - g, 1], [-r, mid, 1], [-0.35, a0 + g, 1]]; };
  return { m, P, C, anillo, tira, en, COPA, borde,
    plato: P(anillo(1)), aro: (k: number) => P(anillo(k)), franja: (h0: number, h1: number, t0?: number, t1?: number) => P(tira(h0, h1, t0, t1)), copa: C(COPA), equis: (g: number) => C(X(g)),
    /** Flecos: hebras de lana, cada una con su largo. `largo(t)` con t de -1 a 1. */
    flecos: (k: number, v0: number, largo: (t: number) => number, w: number, semilla = 3, t0 = -0.96, t1 = 0.96) => { const r = azar(semilla); return cada(k, (i) => { const t = t0 + ((t1 - t0) * (i + 0.5)) / k, [u, v] = en(t, v0), L = largo(t) * r(0.9, 1.06), s = r(-0.012, 0.012) + t * 0.02; return ligero(pincelada([[...m([u, v]), w * a * 0.85], [...m([u + s * 0.4, v + L * 0.5]), w * a], [...m([u + s, v + L]), w * a * 1.02]]), 5); }); },
    /** Motivos de la cinta tejida. */
    dientes: (k: number, h0: number, h1: number, r = 0.5) => cada(k, (i) => { const p = -0.94 + (1.88 * i) / k, d = 1.88 / k, A = en(p + d * (0.5 - r), h1), B = en(p + d * 0.5, h0), D = en(p + d * (0.5 + r), h1); return P([A, B, D]); }),
    rombos: (k: number, h0: number, h1: number, r = 0.42) => cada(k, (i) => { const p = -0.94 + (1.88 * (i + 0.5)) / k, d = (1.88 / k) * r, h = (h0 + h1) / 2; return P([en(p - d, h), en(p, h0), en(p + d, h), en(p, h1)]); }),
  };
};
