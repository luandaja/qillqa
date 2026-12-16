// Orfebrería de Lambayeque: la lámina de oro sicán y el mosaico de las orejeras mochicas. No hay un estudio leído detrás: son reglas sacadas de
// mirar piezas en foto (Commons): tumi sicán con turquesas en hilera, par de plumas de lámina y corona sicán (doble línea y puntos empujados
// por todo el borde), vaso sicán con turquesas engastadas y banda de galones, máscara sicán (MET 1974.271.35: ojo almendrado con la punta
// hacia arriba, colgantes, cinabrio), cabeza de pato de oro del Museo Brüning y orejera mochica del ave guerrera (mosaico). Las reglas:
//  1. la figura ES la lámina: una silueta recortada, plana, de perfil o de frente, quieta y ordenada;
//  2. todo borde va repujado: canto oscuro, filo claro, surco y, por dentro, una hilera de puntos chicos que lo sigue;
//  3. la luz se dice con planos netos de oro: claro el que mira arriba, oscuro el de abajo. No hay reflejos blancos ni sombra bajo la pieza;
//  4. la piedra y la concha solo entran en celdas cerradas, cada placa en su engaste de oro; los fondos de piedra son plaquitas en hiladas;
//  5. plumas y hojas son láminas que se ensanchan hacia la punta, y de las puntas cuelgan discos redondos;
//  6. colores del taller: oro, cobre, turquesa, piedra verde, lapislázuli, concha blanca y parda, spondylus y cinabrio.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { CAJA, escribe } from './_azulejo';
import { azar, capa, n, trazo, type Nodo, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { disco, figura } from './_sillar';

/** De la luz al hueco. */
export type Metal = readonly [brillo: string, luz: string, cuerpo: string, borde: string, hueco: string];
export const ORO: Metal = ['#fff1b8', '#f5cd5b', '#dfa434', '#a3661b', '#5a3010'], COBRE: Metal = ['#f7bd8a', '#d67f43', '#b65a2b', '#7a3318', '#3f1a0f'];
/** Cada piedra viene en tres lajas apenas distintas. */
export type Laja = readonly [string, string, string];
export const TURQUESA: Laja = ['#3aa5a6', '#2a8d95', '#5bbab0'], VERDE: Laja = ['#93b891', '#7fa684', '#abc9a3'], LAPIS: Laja = ['#1e4c8c', '#173c72', '#2d62a4'],
  NOCHE: Laja = ['#1b3257', '#13233f', '#294873'], CONCHA: Laja = ['#f6eedf', '#eadfca', '#fffaf0'], SPONDYLUS: Laja = ['#dc5430', '#c44026', '#ec7448'], PARDO: Laja = ['#c08a58', '#a97445', '#d3a26f'];
export const RESINA = '#23120e', CINABRIO = '#a1231a';

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
const derecho = (f: readonly Pt[]) => area(f) < 0 ? [...f].reverse() : [...f];
const lejos = ([x, y]: Pt, f: readonly Pt[]) => { let m = 99; f.forEach(([a, b], i) => { const [u, v] = f[(i + 1) % f.length], l = (u - a) ** 2 + (v - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - a) * (u - a) + (y - b) * (v - b)) / l)); m = Math.min(m, Math.hypot(x - a - (u - a) * t, y - b - (v - b) * t)); }); return m; };
/** El contorno `w` más adentro (o afuera, con `w` negativo), sin las puntas que se cruzan donde la pieza es angosta. */
export const mete = (g: readonly Pt[], w: number): Pt[] => { const f = derecho(g), k = f.length;
  return f.map((p, i): Pt => { const a = f[(i + k - 1) % k], b = f[(i + 1) % k], la = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
    const m = [-(p[1] - a[1]) / la - (b[1] - p[1]) / lb, (p[0] - a[0]) / la + (b[0] - p[0]) / lb], q = Math.max(w > 0 ? 0.03 : 0.45, (m[0] * m[0] + m[1] * m[1]) / 2); return [p[0] + (m[0] * w) / q, p[1] + (m[1] * w) / q]; }).filter((p) => lejos(p, f) > Math.abs(w) * 0.94); };
/** Se queda con el lado de la recta al que no mira `n`. */
const parte = (f: readonly Pt[], [px, py]: Pt, [nx, ny]: Pt): Pt[] => f.flatMap((a, i): Pt[] => { const b = f[(i + 1) % f.length], A = (px - a[0]) * nx + (py - a[1]) * ny, B = (px - b[0]) * nx + (py - b[1]) * ny, q: Pt[] = A >= 0 ? [a] : []; if (A >= 0 !== B >= 0) { const t = A / (A - B); q.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } return q; });
const corre = (f: readonly Pt[], x: number, y: number) => f.map(([a, b]): Pt => [a + x, b + y]);

type Caja = readonly [number, number, number, number];
const caja = (f: readonly Pt[]): Caja => { let a = 99, b = 99, c = -99, d = -99; for (const [x, y] of f) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
const contiene = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
/** Las capas salen por color: cada figura baja a la última capa de su color que no tenga nada encima de ella. Rozarse no cuenta. */
export const pila = (tol = 0.03) => {
  type Capa = { fill: string; name: string; fs: (readonly Pt[])[]; cs: Caja[]; gs: (readonly Pt[])[] }; const ps: Capa[] = [];
  const pisa = (f: readonly Pt[], g: readonly Pt[]) => { for (let i = 0; i < f.length; i++) { const a = f[i], b = f[(i + 1) % f.length]; for (let j = 0; j < g.length; j++) { const c = g[j], d = g[(j + 1) % g.length], L = (p: Pt, q: Pt, r: Pt) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); if (L(a, b, c) * L(a, b, d) < 0 && L(c, d, a) * L(c, d, b) < 0) return true; } } return contiene(f[0], g) || contiene(g[0], f); };
  return {
    echa: (name: string, fill: string, fs: readonly (readonly Pt[])[]) => { const tope = ps.length; let nueva: Capa | undefined;
      for (const f of fs) { const c = caja(f), mx = (c[0] + c[2]) / 2, my = (c[1] + c[3]) / 2, chico = (e: number) => f.map(([x, y]): Pt => [mx + (x - mx) * (1 - e / Math.max(0.12, c[2] - mx)), my + (y - my) * (1 - e / Math.max(0.12, c[3] - my))]), g = chico(0.03), h = chico(0.07); let va = -1;
        for (let k = tope - 1; k >= 0; k--) { if (ps[k].fill === fill) va = k; if (ps[k].cs.some(([x, y, u, v], j) => x < c[2] && u > c[0] && y < c[3] && v > c[1] && pisa(h, ps[k].gs[j]))) break; }
        let d = ps[va]; if (va < 0) { if (!nueva) ps.push((nueva = { fill, name, fs: [], cs: [], gs: [] })); d = nueva; } d.fs.push(f); d.cs.push(c); d.gs.push(g); } },
    capas: (): Layer[] => { const out: Layer[] = [], usados = new Map<string, number>();
      for (const c of ps) { let d = ''; const sale = () => { const v = (usados.get(c.name) ?? 0) + 1; usados.set(c.name, v); if (d) out.push(drawing(d, [CAJA, CAJA], { name: v > 1 ? `${c.name} ${v}` : c.name, w: 56, h: 56, fill: c.fill } as Partial<ShapeLayer>)); d = ''; }; for (const s of escribe(c.fs, tol)) { if (d.length + s.length > 7800) sale(); d += s; } sale(); } return out; },
  };
};

export const taller = (semilla: number, tol?: number) => {
  const r = azar(semilla), pl = pila(tol); let E: ((p: Pt) => Pt) | null = null;
  const l = { capas: pl.capas, echa: (n: string, c: string, fs: readonly (readonly Pt[])[]) => pl.echa(n, c, E ? fs.map((f) => f.map(E!)) : fs) };
  const t = {
    /** Achica lo que sigue a `k` alrededor de (x, y); `encaja(1)` lo suelta. */
    encaja: (k: number, x = 0, y = 0) => { E = k === 1 ? null : ([a, b]) => [x + (a - x) * k, y + (b - y) * k]; return t; },
    echa: l.echa, capas: (): Layer[] => l.capas(),
    /** Pieza de lámina lisa: canto, filo claro que mira arriba y cuerpo. `w` = ancho del filo. */
    repuja: (_nombre: string, figs: readonly (readonly Pt[])[], o: { p?: Metal; w?: number } = {}) => {
      const p = o.p ?? ORO, w = o.w ?? 0.5, n = p === COBRE ? 'Cobre' : 'Oro', ok = (f: Pt[]) => f.length > 2 && area(f) > 0.03;
      l.echa(`${n}, canto`, p[3], figs.map((f) => derecho(f)));
      l.echa(`${n}, filo claro`, p[1], figs.map((f) => corre(mete(f, w * 0.5), 0, -w * 0.18)).filter(ok));
      l.echa(`${n}, cuerpo`, p[2], figs.map((f) => mete(f, w)).filter(ok));
      return t;
    },
    /** Lámina con doble línea: canto, filo claro, surco y campo. */
    lamina: (figs: readonly (readonly Pt[])[], w = 1, p: Metal = ORO, campo = p[2]) => { const n = p === COBRE ? 'Cobre' : 'Oro';
      l.echa(`${n}, canto`, p[3], figs.map((f) => derecho(f))); l.echa(`${n}, filo claro`, p[1], figs.map((f) => corre(mete(f, w * 0.28), 0, -w * 0.08)));
      l.echa(`${n}, surco`, p[3], figs.map((f) => mete(f, w * 0.78))); l.echa(`${n}, campo`, campo, figs.map((f) => mete(f, w))); return t; },
    /** Puntos empujados, chicos, en hilera: media luna oscura abajo y el bulto claro. */
    puntos: (cs: readonly Pt[], r = 0.3, p: Metal = ORO) => { l.echa('Puntos, hueco', p[3], cs.map(([x, y]) => disco(x, y + r * 0.35, r, 6))); l.echa('Puntos', p[0], cs.map(([x, y]) => disco(x, y - r * 0.12, r * 0.8, 6))); return t; },
    /** Placas engastadas: una piedra por celda, y el oro que la sujeta alrededor. */
    engasta: (nombre: string, figs: readonly (readonly Pt[])[], color: string, o: { aro?: number; p?: Metal; junta?: boolean } = {}) => { const a = o.aro ?? 0.34, p = o.p ?? ORO;
      if (a) { l.echa('Engaste, canto', p[3], figs.map((f) => mete(f, -a - 0.16))); l.echa('Engaste', p[1], figs.map((f) => mete(f, -a))); }
      if (o.junta !== false) l.echa('Engaste, junta', RESINA, figs.map((f) => mete(f, -0.11))); l.echa(nombre, color, figs.map((f) => derecho(f))); return t; },
    /** Ojo almendrado con la punta de afuera hacia arriba; la pupila es una piedra redonda. `m` = -1 si mira a la izquierda. */
    ojo: (x: number, y: number, s: number, m: 1 | -1 = 1) => { const f = figura(([[1.45, 0.3, 1], [0.75, -0.75], [-0.4, -1], [-1.2, -1], [-2.05, -1.5, 1], [-1.65, 0.05], [-0.8, 0.95], [0.45, 0.95]] as Nodo[]).map(([a, b, e]): Nodo => e ? [x + a * s * m, y + b * s, 1] : [x + a * s * m, y + b * s]), 4);
      l.echa('Ojo, canto', ORO[3], [mete(f, -0.4)]); l.echa('Ojo, filo', ORO[1], [mete(f, -0.24)]); l.echa('Ojo, surco', ORO[3], [f]); l.echa('Ojo, almendra', ORO[0], [mete(f, 0.2)]); l.echa('Pupila', RESINA, [disco(x - 0.15 * s * m, y, 0.74 * s, 16)]); l.echa('Pupila, piedra', TURQUESA[2], [disco(x - 0.15 * s * m, y, 0.5 * s, 13)]); l.echa('Pupila', RESINA, [disco(x - 0.15 * s * m, y, 0.17 * s, 8)]); return t; },
    /** Discos que penden de su argolla. `y` = de dónde cuelgan. */
    penden: (cs: readonly Pt[], r: number, largo = 0.7) => { l.echa('Argollas', ORO[1], cs.map(([x, y]) => bloqueDe(x, y, 0.13, largo))); l.echa('Discos, canto', ORO[3], cs.map(([x, y]) => disco(x, y + largo + r * 0.85, r, 14))); l.echa('Discos', ORO[1], cs.map(([x, y]) => disco(x, y + largo + r * 0.8, r * 0.78, 13))); l.echa('Discos, campo', ORO[2], cs.map(([x, y]) => disco(x, y + largo + r * 0.92, r * 0.5, 10))); return t; },
    /** Surcos en la lámina: la línea hundida y, pegado abajo, el filo que recoge luz. */
    surco: (nombre: string, lineas: readonly (readonly Pt[])[], w = 0.3, p: Metal = ORO) => { l.echa(`${nombre}, surco`, p[3], lineas.map((c) => cinta(c, w))); return t; },
    /** Mosaico: cada figura se llena de lajas sobre su cama de resina. `paso` = tamaño de la laja; 0 = una sola laja por figura. */
    incrusta: (nombre: string, figs: readonly (readonly Pt[])[], piedra: Laja, o: { paso?: number; junta?: number; cama?: number; enCama?: string } = {}) => {
      const paso = o.paso ?? 2.2, j = o.junta ?? 0.2, cama = o.cama ?? 0.32, tonos: Pt[][][] = [[], [], []];
      if (cama) l.echa('Resina', o.enCama ?? RESINA, figs.map((f) => mete(f, -cama)));
      for (const g of figs) { const f = derecho(g), xs = f.map((q) => q[0]), ys = f.map((q) => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
        const pon = (q: Pt[]) => { if (q.length > 2 && area(q) > 0.06) { const z = r(); tonos[z < 0.5 ? 0 : z < 0.78 ? 1 : 2].push(q); } };
        if (!paso) { pon(f); continue; }
        const nx = Math.max(1, Math.round((x1 - x0) / paso)), ny = Math.max(1, Math.round((y1 - y0) / paso)), c: Pt[] = [];
        for (let i = 0; i < ny; i++) for (let k = 0; k < nx; k++) c.push([x0 + ((k + 0.5 + (i % 2 ? 0.22 : -0.22) + r(-0.24, 0.24)) * (x1 - x0)) / nx, y0 + ((i + 0.5 + r(-0.3, 0.3)) * (y1 - y0)) / ny]);
        for (const a of c) { let q: Pt[] = f; for (const b of c) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!d || d > paso * 3.4) continue; const n: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; q = parte(q, [(a[0] + b[0]) / 2 - (n[0] * j) / 2, (a[1] + b[1]) / 2 - (n[1] * j) / 2], n); if (q.length < 3) break; } pon(q); } }
      tonos.forEach((g, i) => g.length && l.echa(`${nombre}${['', ', laja oscura', ', laja clara'][i]}`, piedra[i], g)); return t;
    },
  };
  return t;
};

const bloqueDe = (x: number, y: number, w: number, h: number): Pt[] => [[x - w, y], [x + w, y], [x + w, y + h], [x - w, y + h]];
/** Puntos a distancia pareja siguiendo un contorno. */
export const hilera = (f: readonly Pt[], paso: number, abierto = false): Pt[] => { const c = abierto ? [...f] : [...f, f[0]], largo = c.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - c[i][0], p[1] - c[i][1]), 0), k = Math.max(1, Math.round(largo / paso)), q = largo / k, out: Pt[] = []; let falta = abierto ? 0 : q / 2;
  for (let i = 1; i < c.length; i++) { const [a, b] = c[i - 1], [u, v] = c[i], l = Math.hypot(u - a, v - b); let d = falta; for (; d <= l + 1e-6; d += q) out.push([a + ((u - a) * d) / (l || 1), b + ((v - b) * d) / (l || 1)]); falta = d - l; } return out; };
/** Pluma de lámina: angosta en el cañón, se ensancha hasta la punta. De `a` a `b` del largo. */
export const pluma = (x: number, y: number, g: number, l: number, w: number, o: { w0?: number; a?: number; b?: number } = {}): Pt[] => { const a = o.a ?? 0, b = o.b ?? 1, w0 = o.w0 ?? w * 0.3, an = (q: number) => (w0 + (w - w0) * q) / 2, c = Math.cos(g * 0.017453), s = Math.sin(g * 0.017453), m = (w / l) * 0.42;
  const p: Pt[] = [[a, -an(a)], [b - m, -an(b)], [b - m * 0.3, -an(b) * 0.72], [b, 0], [b - m * 0.3, an(b) * 0.72], [b - m, an(b)], [a, an(a)]]; return p.map(([u, v]): Pt => [x + u * l * c - v * s, y + u * l * s + v * c]); };
/** Varias figuras como una sola silueta: giran todas para el mismo lado y donde se pisan no queda hueco. */
export const nube = (cs: readonly (readonly [number, number, number])[], x: number, y: number, g: number, s: number, mas = 0): Pt[][] => { const a = g * 0.017453, c = Math.cos(a) * s, q = Math.sin(a) * s; return cs.map(([u, v, m]) => disco(x + u * c - v * q, y + u * q + v * c, m * s + mas, 13)); };
/** Cinta de ancho parejo por los puntos. */
export const cinta = (c: readonly Pt[], w: number, w1 = w): Pt[] => { const iz: Pt[] = [], de: Pt[] = [], k = c.length; c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, g = (w + ((w1 - w) * i) / Math.max(1, k - 1)) / 2; iz.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); de.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); }); return derecho([...iz, ...de.reverse()]); };
export const rueda = (x: number, y: number, s: number, k: number, g = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832 + g) * s, y + Math.sin((i / k) * 6.2832 + g) * s]);
/** Vano de arco de medio punto, apoyado en `y`. */
export const vano = (x: number, y: number, w: number, h: number, k = 12): Pt[] => [[x - w / 2, y], ...Array.from({ length: k + 1 }, (_, i): Pt => [x - Math.cos((i / k) * Math.PI) * (w / 2), y - h + w / 2 - Math.sin((i / k) * Math.PI) * (w / 2)]), [x + w / 2, y]];

// ---- letras: palo grueso que se ensancha en las puntas, como las placas colgantes
const V = (...p: Pt[]) => p, arco = (cx: number, rx: number, a: number, b: number, g: number): Pt[] => { const f = (s: number, t: number): Pt => [cx + Math.cos(t) * (rx - s), 0.5 + Math.sin(t) * (0.52 - s)], k = 20; return [...Array.from({ length: k + 1 }, (_, i) => f(0, a + ((b - a) * i) / k)), ...Array.from({ length: k + 1 }, (_, i) => f(g, b - ((b - a) * i) / k))]; };
const elipse = (cx: number, rx: number, ry: number, k = 26): Pt[] => Array.from({ length: k }, (_, i): Pt => [cx + Math.cos((i / k) * 6.2832) * rx, 0.5 + Math.sin((i / k) * 6.2832) * ry]);
const LETRA: Record<string, [ancho: number, lleno: Pt[], ...huecos: Pt[][]]> = {
  C: [0.76, arco(0.44, 0.44, -0.78, -5.5, 0.27)],
  H: [0.86, V([0, 0], [0.31, 0], [0.28, 0.37], [0.58, 0.37], [0.55, 0], [0.86, 0], [0.82, 0.5], [0.86, 1], [0.55, 1], [0.58, 0.62], [0.28, 0.62], [0.31, 1], [0, 1], [0.04, 0.5])],
  I: [0.32, V([0, 0], [0.32, 0], [0.28, 0.5], [0.32, 1], [0, 1], [0.04, 0.5])],
  L: [0.66, V([0, 0], [0.31, 0], [0.28, 0.5], [0.28, 0.74], [0.67, 0.7], [0.67, 1], [0, 1], [0.04, 0.5])],
  A: [0.96, V([0.32, 0], [0.64, 0], [0.96, 1], [0.64, 1], [0.59, 0.82], [0.37, 0.82], [0.32, 1], [0, 1]), V([0.48, 0.28], [0.555, 0.6], [0.405, 0.6])],
  Y: [0.9, V([0, 0], [0.32, 0], [0.45, 0.36], [0.58, 0], [0.9, 0], [0.59, 0.62], [0.62, 1], [0.28, 1], [0.31, 0.62])],
  O: [0.88, elipse(0.44, 0.44, 0.52), elipse(0.44, 0.17, 0.25, 16)],
};
const nombre = (s: string, alto: number, aire: number, cx: number, cy: number) => { const ancho = [...s].reduce((a, c) => a + LETRA[c][0] * alto + aire, -aire), llenos: Pt[][] = [], huecos: Pt[][] = []; let x = cx - ancho / 2;
  for (const c of s) { const [w, f, ...h] = LETRA[c], pon = (p: readonly Pt[]) => derecho(p.map(([a, b]): Pt => [x + a * alto, cy + (b - 0.5) * alto])); llenos.push(pon(f)); huecos.push(...h.map(pon)); x += w * alto + aire; } return { llenos, huecos }; };

// ---- lo que encaja
const suelta = (name: string, color: string, fs: readonly (readonly Pt[])[], filo = '', w = 0): Layer => ({ ...drawing(escribe(fs, 0.03).join(''), [CAJA, CAJA], { name, w: 56, h: 56, fill: color } as Partial<ShapeLayer>), ...(w ? { stroke: w, strokeColor: filo } : {}) }) as Layer;
const ronda = (x: number, y: number, s: number) => `M${n(x - s)} ${n(y)}a${n(s)} ${n(s)} 0 1 1 ${n(s * 2)} 0a${n(s)} ${n(s)} 0 1 1 ${n(-s * 2)} 0z`;
const conFilo = (name: string, fill: string, color: string, w: number, ...d: string[]): Layer => drawing(d.join(''), [56, 56], { name, fill, stroke: w, strokeColor: color } as Partial<ShapeLayer>);
/** Punto empujado, del ancho de la línea. */
const golpe = ([x, y]: Pt) => `M${n(x)} ${n(y)}h.01`;
/** La letra de lámina: cara clara y campo hundido, con el ojo calado. */
const lamina = (name: string, { llenos, huecos }: ReturnType<typeof nombre>, hunde: number, campo: string): Layer[] => { const al = (f: readonly Pt[]) => [...derecho(f)].reverse();
  return [suelta(name, ORO[1], [...llenos, ...huecos.map(al)]), suelta(`${name}, campo`, campo, [...llenos.map((f) => mete(f, hunde)), ...huecos.map((f) => al(mete(f, -hunde)))])]; };

const PIEDRA = { lapis: [LAPIS[0], '#1a437d', '#245799', '#153768'], cinabrio: [CINABRIO, '#942018', '#ac2b20', '#821a12'] } as const;
/** El campo de las orejeras: mosaico de plaquitas a escuadra, de 2,5 mm para que se repita cada 50. El corte es el mismo en lapislázuli y en
 *  cinabrio: las juntas siguen de una pieza a la otra aunque cambie la piedra. */
export const mosaico = (de: keyof typeof PIEDRA): Layer[] => { const r = azar(23), [, oscura, clara, junta] = PIEDRA[de], tonos: string[][] = [[], []], G = Array.from({ length: 23 }, (_, i) => n(-27.5 + i * 2.5));
  for (let j = 0; j < 15; j++) for (let i = 0; i < 20; i++) { const z = r(); if (z < 0.24) tonos[z < 0.15 ? 0 : 1].push(`M${n(-25 + i * 2.5)} ${n(-25 + j * 2.5)}h2.5v2.5h-2.5z`); }
  return [capa('Mosaico, placas oscuras', oscura, ...tonos[0]), capa('Mosaico, placas claras', clara, ...tonos[1]), trazo('Mosaico, juntas', junta, 0.2, ...G.map((x) => `M${x} -28V12.5`), ...G.slice(0, 16).map((y) => `M-28 ${y}H28`))]; };
export const fondo = (de: keyof typeof PIEDRA) => bg({ a: PIEDRA[de][0] });

/** Lo que se repite igual en las piezas de Chiclayo para que encajen en cuadrícula: en cada costado, media orejera de oro con su mosaico en
 *  gajos; arriba y abajo, medio collar de piedras engastadas; abajo, el zócalo con su filete de puntos (uno cada 1,25 mm) y el nombre. */
export const union = (): Layer[] => {
  const L = [-25, 25], Y = 3, gajos = (k: number) => L.flatMap((x) => Array.from({ length: 6 }, (_, i): Pt[] => { const a = ((i * 2 + k) / 12) * 6.2832, e = (s: number, t: number): Pt => [x + Math.cos(a + t) * s, Y + Math.sin(a + t) * s]; return [e(2.25, -0.2), e(3.9, -0.22), e(3.98, 0), e(3.9, 0.22), e(2.25, 0.2)]; }));
  const galon = (k: number) => Array.from({ length: 12 }, (_, i) => `M${n(-29.6 + (i * 2 + k) * 2.5)} 16.2h1.9l1.5 2.8-1.5 2.8h-1.9l1.5-2.8z`);
  return [
    ...[conFilo('Orejera de unión', ORO[2], ORO[3], 0.3, ...L.map((x) => ronda(x, Y, 5.6))), trazo('Orejera de unión, puntos', ORO[0], 0.55, ...L.flatMap((x) => rueda(x, Y, 4.97, 24, 0.1309).map(golpe))), conFilo('Orejera de unión, resina', RESINA, ORO[1], 0.4, ...L.map((x) => ronda(x, Y, 4.2))),
      suelta('Orejera de unión, turquesa', TURQUESA[0], gajos(0)), suelta('Orejera de unión, concha', CONCHA[0], gajos(1)), conFilo('Orejera de unión, centro', SPONDYLUS[0], ORO[1], 0.5, ...L.map((x) => ronda(x, Y, 1.7)))],
    capa('Zócalo', RESINA, 'M-29 12.4H29V29H-29z'), conFilo('Zócalo, filete', ORO[2], ORO[1], 0.35, 'M-30 12.6H30V14.5H-30z'), trazo('Zócalo, puntos', ORO[0], 0.62, `M-28.75 13.55${'h.01m1.24 0'.repeat(46)}h.01`),
    conFilo('Piedras de unión, engaste', ORO[2], ORO[1], 0.35, ...L.flatMap((y) => [ronda(0, y, 2.35), ...[-1, 1].map((s) => `M${s * 2.5} ${y}q${s * 2.4}-4 ${s * 4.9} 0q${-s * 2.4} 4 ${-s * 4.9} 0z`)])),
    capa('Piedras de unión, turquesa', TURQUESA[2], ...L.flatMap((y) => [-1, 1].map((s) => `M${s * 3.4} ${y}q${s * 1.55}-2.2 ${s * 3.1} 0q${-s * 1.55} 2.2 ${-s * 3.1} 0z`))), capa('Piedras de unión, spondylus', SPONDYLUS[0], ...L.map((y) => ronda(0, y, 1.45))),
    (({ llenos, huecos }) => suelta(NOMBRE, ORO[2], [...llenos.map((f) => mete(f, 0.1)), ...huecos.map((f) => [...mete(f, -0.1)].reverse())], ORO[1], 0.36))(nombre('CHICLAYO', 4.1, 1.05, 0, 18.9)),
    // en su lugar, los galones del vaso sicán, uno de turquesa y otro de oro
    ...[capa(FRANJA, TURQUESA[0], ...galon(0)), capa(`${FRANJA}, oro`, ORO[1], ...galon(1))].map((l) => ({ ...l, hidden: true })),
  ];
};
const abierta = (f: readonly Pt[]) => `M${f.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;
/** La foto con marco: la lámina de la corona, doble línea y puntos empujados, con una turquesa de cada dos. */
export const conFoto = (p: Pieza): Made => {
  const raya = (name: string, color: string, w: number, k: number) => trazo(name, color, w, ...contornoFoto(p, k).map(abierta)), sitios = alrededor(p, 2.7).filter((a) => !a.esquina).map(({ x, y }): Pt => [x, y]), par = ([x, y]: Pt) => Math.round((Math.abs(x) > 22 ? y : x) / 2.5 - 0.5) % 2 === 0;
  return { bg: bg({ a: RESINA }), layers: [raya('Marco, canto', ORO[1], 3.5, 2.5), raya('Marco, lámina', ORO[2], 2.7, 2.5), trazo('Marco, hueco de los puntos', ORO[3], 1.5, ...sitios.map(golpe)), trazo('Marco, puntos', ORO[0], 0.8, ...sitios.filter((q) => !par(q)).map(golpe)), trazo('Marco, turquesas', TURQUESA[2], 1.15, ...sitios.filter(par).map(golpe)),
    ...union(), raya('Marco, filo', ORO[0], 0.6, 0.3), foto(p), ...frase(p, ORO[0], RESINA)] };
};
/** Solo el título: la ciudad en dos renglones de lámina, uno con alma de turquesa y otro de spondylus. */
export const titulo = (): Made => {
  const [a, b] = lamina(TITULO, nombre('CHI', 12, 2.6, 0, -9.8), 0.85, TURQUESA[0]), c = lamina(`${TITULO}, segundo renglón`, nombre('CLAYO', 7, 0.95, 0, 3.6), 0.75, SPONDYLUS[0]);
  return { bg: bg({ a: RESINA }), layers: [a, b, ...c, ...conTitulo(union())] };
};
