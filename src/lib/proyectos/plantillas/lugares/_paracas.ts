// Ica: el bordado de los mantos de Paracas Necrópolis en su modo «bloques de color». Reglas, vistas en mantos de Gotemburgo, del Museo
// de Brooklyn y de Google Art Project, y leídas en el Bard Graduate Center y el Museo Precolombino:
//  1. primero se borda la línea de afuera y después se llena: las hileras siguen la curva de la figura, como las vetas de una madera;
//  2. el fondo del bloque también va bordado, con hileras rectas, a plomo con la tela; entre hilera e hilera asoma la tela oscura;
//  3. cada parte es un bloque de lana de un solo color, sin sombra: lo de adentro (ojo, banda, pluma) es otra línea o una figura menor;
//  4. la misma figura se repite en damero o a tresbolillo y cambia de colores y de sentido; el borde lleva las suyas de cabeza;
//  5. los apéndices salen del cuerpo como cintas con dientes y terminan en otra figura.
import { contorno, type Nodo, type Pt } from './_dibujo';
import { aligera, curva, pila, punto } from './_pila';

/** Lanas: [hilo, hueco entre hileras, puntada a la luz]. Los huecos son pocos tonos: es la misma tela de abajo la que asoma. */
export type Lana = readonly [string, string, string];
const H = { noche: '#14172b', vino: '#6b1d2c', tostado: '#a9733a', agua: '#547580' };
export const LANA = {
  noche: ['#1f2440', H.noche, '#39436c'], oliva: ['#56622f', H.noche, '#8d9c5e'], guinda: ['#b5383f', H.vino, '#cf5a55'], morado: ['#6b3560', H.vino, '#cf5a55'], marron: ['#5d3a25', H.vino, '#cf5a55'], mostaza: ['#b57a2c', H.vino, '#f2c468'],
  rosa: ['#dc8f86', H.tostado, '#fff3d6'], oro: ['#e0a53c', H.tostado, '#f2c468'], crema: ['#f3e6c8', H.tostado, '#fff3d6'], celeste: ['#6d9cba', H.agua, '#a8c4c0'], salvia: ['#86a184', H.agua, '#a8c4c0'],
} as const satisfies Record<string, Lana>;
const NOMBRE = new Map<string, string>(Object.entries(LANA).map(([k, l]) => [l[0], k] as const));
const adentro = (x: number, y: number, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
const lejos = (x: number, y: number, f: readonly Pt[]) => { let m = 99; for (let i = 1; i < f.length; i++) { const [a, b] = f[i - 1], [u, v] = f[i], p = u - a, q = v - b, t = Math.max(0, Math.min(1, ((x - a) * p + (y - b) * q) / (p * p + q * q || 1))); m = Math.min(m, Math.hypot(x - a - t * p, y - b - t * q)); } return m; };
/** Hileras de puntada: curvas a distancia pareja de un eje (o del propio contorno), cortadas donde termina la figura. */
export const hileras = (forma: readonly Pt[], paso: number, eje?: readonly Pt[], desde = 0, tope = 99): Pt[][] => {
  const h = 0.36, xs = forma.map((p) => p[0]), ys = forma.map((p) => p[1]), x0 = Math.min(...xs) - h, y0 = Math.min(...ys) - h, nx = Math.ceil((Math.max(...xs) - x0) / h) + 2, ny = Math.ceil((Math.max(...ys) - y0) / h) + 2;
  const borde = [...forma, forma[0]], linea = eje ?? borde, f = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => lejos(x0 + i * h, y0 + j * h, linea)));
  const tramos: [Pt, Pt][][] = [];
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const cx = x0 + (i + 0.5) * h, cy = y0 + (j + 0.5) * h; if (!adentro(cx, cy, forma) || (eje && lejos(cx, cy, borde) < 0.16)) continue;
    const v = [f[j][i], f[j][i + 1], f[j + 1][i + 1], f[j + 1][i]], p: Pt[] = [[x0 + i * h, y0 + j * h], [x0 + (i + 1) * h, y0 + j * h], [x0 + (i + 1) * h, y0 + (j + 1) * h], [x0 + i * h, y0 + (j + 1) * h]];
    for (let k = Math.ceil((Math.min(...v) - desde) / paso); k <= (Math.max(...v) - desde) / paso; k++) { const n = desde + k * paso; if (n < 0.1 || n > tope) continue; const c: Pt[] = [];
      for (let s = 0; s < 4; s++) { const a = v[s], b = v[(s + 1) % 4]; if (a > n !== b > n) { const t = (n - a) / (b - a), q = p[(s + 1) % 4]; c.push([p[s][0] + (q[0] - p[s][0]) * t, p[s][1] + (q[1] - p[s][1]) * t]); } }
      for (let s = 0; s + 1 < c.length; s += 2) (tramos[k] ??= []).push([c[s], c[s + 1]]); }
  }
  const out: Pt[][] = [], id = ([x, y]: Pt) => `${Math.round(x * 500)},${Math.round(y * 500)}`;
  for (const nivel of tramos) { if (!nivel) continue; const pend = new Set(nivel), nudo = new Map<string, [Pt, Pt][]>(); for (const t of nivel) for (const p of t) nudo.set(id(p), [...(nudo.get(id(p)) ?? []), t]);
    for (const t of nivel) { if (!pend.delete(t)) continue; const c: Pt[] = [...t];
      for (const punta of [0, 1]) for (;;) { const q = punta ? c[c.length - 1] : c[0], s = nudo.get(id(q))?.find((z) => pend.has(z)); if (!s) break; pend.delete(s); const o = id(s[0]) === id(q) ? s[1] : s[0]; if (punta) c.push(o); else c.unshift(o); }
      if (c.reduce((a, [x, y], i) => a + (i ? Math.hypot(x - c[i - 1][0], y - c[i - 1][1]) : 0), 0) > 2.4) out.push(aligera(c, 0.05)); } }
  return out;
};

// ---- figuras
export const figura = (pts: readonly Nodo[], fino = 4): Pt[] => contorno(pts, false, fino);
export const bloque = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const disco = (x: number, y: number, r: number, k = 12, ry = r): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const cerrada = (f: readonly Pt[]): Pt[] => [...f, f[0], f[1]];
export type Sitio = { x: number; y: number; g?: number; s?: number; espejo?: boolean };
export const pon = (f: readonly Pt[], { x, y, g = 0, s = 1, espejo }: Sitio): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; }); };
/** Cinta de ancho `w` a lo largo de una curva. */
export const cinta = (pts: readonly Nodo[], w: number | ((t: number) => number), fino = 5): Pt[] => { const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [];
  c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, g = (typeof w === 'number' ? w : w(i / (k - 1))) / 2; iz.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); de.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); });
  return [...iz, ...de.reverse()]; };
/** Dientes: triangulitos a lo largo de una curva, hacia la izquierda de su marcha (`lado` = -1, hacia la derecha). */
export const dientes = (pts: readonly Pt[], paso: number, alto: number, lado = 1): Pt[][] => { const out: Pt[][] = []; let s = paso / 2;
  for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [u, v] = pts[i], l = Math.hypot(u - a, v - b) || 1e-6, dx = (u - a) / l, dy = (v - b) / l; while (s < l) { const x = a + dx * s, y = b + dy * s, w = paso * 0.42; out.push([[x - dx * w, y - dy * w], [x + dx * w, y + dy * w], [x + dy * alto * lado, y - dx * alto * lado]]); s += paso; } s -= l; } return out; };
/** Zigzag bordado entre dos puntos. */
export const zigzag = ([a, b]: Pt, [u, v]: Pt, k: number, alto: number): Pt[] => Array.from({ length: k * 2 + 1 }, (_, i): Pt => { const t = i / (k * 2), l = Math.hypot(u - a, v - b) || 1, d = i % 2 ? alto : 0; return [a + (u - a) * t - ((v - b) / l) * d, b + (v - b) * t + ((u - a) / l) * d]; });

// ---- el manto
type Opcion = { eje?: readonly (readonly Pt[] | undefined)[]; paso?: number; luz?: boolean; filo?: string; wf?: number; liso?: boolean; tope?: number };
export const manto = () => {
  const p = pila(), HUECO: Record<string, string> = { [H.noche]: 'de tela oscura', [H.vino]: 'de tela guinda', [H.tostado]: 'de tela tostada', [H.agua]: 'de tela azul' }, de = (c: string) => NOMBRE.get(c) ?? HUECO[c] ?? 'a la luz';
  const llena = (nombre: string, c: string, fs: readonly (readonly Pt[])[]) => p.echa(nombre, `Lana ${de(c)}`, { fill: c }, fs.map((f) => curva(f, true)));
  const hebra = (nombre: string, que: string, c: string, w: number, fs: readonly (readonly Pt[])[], dash = 0, cierra = false) => p.echa(nombre, `${que} ${de(c)}`, { color: c, w, ...(dash ? { dash } : {}) }, fs.map((f) => curva(f, cierra, w / 2)));
  const m = {
    capas: p.capas,
    /** Paño bordado: hileras rectas. */
    pano: (nombre: string, l: Lana, cajas: readonly (readonly [number, number, number, number])[], paso = 0.74) => {
      llena(nombre, l[0], cajas.map(([a, b, c, d]) => bloque(a, b, c, d)));
      const fila = (luz: boolean) => cajas.flatMap(([a, b, c, d]) => { const n = Math.round((c - a) / paso), q = (c - a) / n; return Array.from({ length: luz ? n : n - 1 }, (_, i): Pt[] => { const x = a + (luz ? 0.5 : 1) * q + i * q; return [[x, b + (luz ? ((i * 37) % 11) * 0.11 : 0)], [x, d]]; }); });
      hebra(`${nombre}, hileras`, 'Hileras', l[1], 0.1, fila(false)); hebra(`${nombre}, puntada`, 'Puntada', l[2], 0.15, fila(true), 0.6); return m; },
    /** Bloques de un color: la línea de afuera, las hileras que la siguen y la puntada. */
    color: (nombre: string, l: Lana, formas: readonly (readonly Pt[])[], o: Opcion = {}) => {
      const paso = o.paso ?? 0.8;
      if (o.filo) hebra(`${nombre}, filo`, 'Filo', o.filo, (o.wf ?? 0.4) * 2, formas, 0, true);
      llena(nombre, l[0], formas); if (o.liso) return m;
      hebra(`${nombre}, hileras`, 'Hileras', l[1], 0.1, formas.flatMap((f, i) => hileras(f, paso, o.eje?.[i], 0, o.tope)));
      if (o.luz !== false) hebra(`${nombre}, puntada`, 'Puntada', l[2], 0.15, formas.flatMap((f, i) => hileras(f, paso, o.eje?.[i], paso / 2)), 0.6); return m; },
    /** Puntada suelta: una línea bordada encima. */
    linea: (nombre: string, l: Lana, w: number, lineas: readonly (readonly Pt[])[]) => { hebra(nombre, 'Línea', l[0], w, lineas); return m; },
    punto: (nombre: string, l: Lana, w: number, pts: readonly Pt[]) => { p.echa(nombre, `Nudos ${de(l[0])}`, { color: l[0], w }, pts.map((q) => punto(q, w))); return m; },
    /** I C A: cada letra es un bloque de otro color, bordado siguiendo su contorno. */
    ica: (y: number, colores: readonly [Lana, Lana, Lana], filo: Lana, h = 5.7, aire = 4.4) => { const anchos = [0.62, 0.98, 1.08].map((w) => w * h), total = anchos.reduce((a, b) => a + b, 0) + aire * 2; let x = -total / 2;
      const letras = LETRAS.map((fs, i) => { const x0 = x; x += anchos[i] + aire; return fs.map((f) => contorno(f.map(([a, b, q]): Nodo => q ? [x0 + a * h, y + (b - 0.5) * h, 1] : [x0 + a * h, y + (b - 0.5) * h]), false, 5)); });
      hebra('Ica, filo', 'Filo', filo[0], 1, letras.map((f) => f[0]), 0, true);
      letras.forEach(([f, ojo], i) => { m.color(`Letra ${'ICA'[i]}`, colores[i], [f], { paso: 0.62, luz: false, tope: 0.7 }); if (ojo) llena('Ojo de la A', filo[0], [ojo]); }); return m; },
  };
  return m;
};
/** Letras anchas, de cinta: caben tres o cuatro hileras en cada palo. */
const LETRAS: readonly (readonly Nodo[])[][] = [
  [[[0, 0, 1], [0.62, 0, 1], [0.62, 0.25, 1], [0.47, 0.25, 1], [0.47, 0.75, 1], [0.62, 0.75, 1], [0.62, 1, 1], [0, 1, 1], [0, 0.75, 1], [0.15, 0.75, 1], [0.15, 0.25, 1], [0, 0.25, 1]]],
  [[[0.98, 0.34, 1], [0.69, 0.4, 1], [0.6, 0.3], [0.49, 0.27], [0.36, 0.34], [0.31, 0.5], [0.36, 0.66], [0.49, 0.73], [0.6, 0.7], [0.69, 0.6, 1], [0.98, 0.66, 1], [0.84, 0.91], [0.5, 1.01], [0.16, 0.88], [0, 0.5], [0.16, 0.12], [0.5, -0.01], [0.84, 0.09]]],
  [[[0.36, 0, 1], [0.72, 0, 1], [1.08, 1, 1], [0.76, 1, 1], [0.7, 0.8, 1], [0.38, 0.8, 1], [0.32, 1, 1], [0, 1, 1]], [[0.54, 0.28, 1], [0.64, 0.58, 1], [0.44, 0.58, 1]]],
];
