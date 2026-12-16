// Mosaico de mullu (Tumbes). En la costa de Tumbes hubo talleres que cortaban, desgastaban y pulían conchas: Spondylus (mullu) sobre todo, y
// también Anadara y madreperla (Velázquez, Melgar y Hocquenghem 2006, sobre Rica Playa; Vílchez y otros, guía de Cabeza de Vaca, p. 22). De
// esos talleres se conocen cuentas, colgantes y figuritas; el mosaico mismo es de la orfebrería de la costa norte, que pegaba plaquitas de
// concha, madreperla y piedra verde azul con resina (orejeras moche del Museo Larco). Se juntan aquí las dos cosas. Reglas:
//  1. nada es una mancha: todo color es una plaquita cortada a mano, de cuatro o cinco lados, nunca igual a la vecina;
//  2. las plaquitas van en hileras que siguen la forma (la cola, la costilla de la concha, la raíz), no una cuadrícula;
//  3. entre una y otra se ve la resina oscura; la figura tiene su cama de resina y el fondo le hace una primera hilera alrededor;
//  4. cada material trae varios tonos, porque cada valva es distinta: mullu rojo, naranja y coral; mullu violeta; nácar; Anadara negra y
//     parda; piedra verde azul;
//  5. las sartas de cuentas (disco con su agujero) separan el nombre, que va también en plaquitas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, capa, contorno, n, trazo, type Nodo, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { dentro, enCapas, type Puesta } from './_negativo';

export const RESINA = '#1c1315';
/** Los tonos de cada material, del más usado al menos. */
export const VALVA = {
  rojo: ['#d5432a', '#c23623', '#e2583a'], naranja: ['#ee7b35', '#f29150', '#e2662b'], coral: ['#f3a98a', '#f7c0a4', '#ee9475'], violeta: ['#6d3b73', '#834e88', '#5a2f61'], lila: ['#b48fb9', '#c5a5c7', '#a37ca9'],
  hueso: ['#d3c4aa', '#e0d3bc', '#c2b196'], nacar: ['#f3ebdc', '#e6e3d6', '#f2ddd2'], negra: ['#2f2730', '#3d3138', '#262026'], concha: ['#4b4149', '#5a4e56', '#3f353f'], canela: ['#b06c48', '#bd7a55', '#9f5e3d'], parda: ['#8f7f70', '#a39382', '#7a6a5e'], verde: ['#2e8f7f', '#3fa592', '#237567'], agua: ['#74c0b4', '#8dd0c2', '#5fb0a6'],
};
export type Tonos = readonly string[];
export type Plaquita = readonly Pt[];
export type Curva = (u: number, v: number) => Pt;

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
export const centro = (f: readonly Pt[]): Pt => [f.reduce((s, p) => s + p[0], 0) / f.length, f.reduce((s, p) => s + p[1], 0) / f.length];
/** Recorta `f` (cualquier forma) a una plaquita convexa. */
const corta = (f: readonly Pt[], q: readonly Pt[]): Pt[] => { const s = area(q) < 0 ? -1 : 1; let p = [...f];
  for (let i = 0; i < q.length && p.length; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % q.length], lado = ([x, y]: Pt) => s * ((bx - ax) * (y - ay) - (by - ay) * (x - ax)), o: Pt[] = [];
    for (let j = 0; j < p.length; j++) { const a = p[j], b = p[(j + 1) % p.length], A = lado(a), B = lado(b); if (A >= 0) o.push(a); if (A >= 0 !== B >= 0) { const t = A / (A - B); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } p = o; }
  return p; };
/** Desgasta los bordes `d` mm: la junta. */
const desgasta = (f: readonly Pt[], d: number): Pt[] => { const s = area(f) < 0 ? 1 : -1, k = f.length, l = f.map((a, i) => { const b = f[(i + 1) % k], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (s * (b[1] - a[1])) / L, ny = (-s * (b[0] - a[0])) / L; return { x: a[0] + nx * d, y: a[1] + ny * d, u: b[0] - a[0], v: b[1] - a[1] }; });
  return l.map((b, i): Pt => { const a = l[(i + k - 1) % k], c = a.u * b.v - a.v * b.u; if (Math.abs(c) < 1e-4) return [b.x, b.y]; const t = ((b.x - a.x) * b.v - (b.y - a.y) * b.u) / c; return [a.x + a.u * t, a.y + a.v * t]; }); };
const sirve = (f: readonly Pt[], o: readonly Pt[]) => f.length > 2 && area(f) * area(o) > 0 && Math.abs(area(f)) > 0.1 && Math.abs(area(f)) < Math.abs(area(o));

export const suave = (pts: readonly Nodo[], fino = 6) => contorno(pts, false, fino);
export const disco = (x: number, y: number, rx: number, ry = rx, k = 12, giro = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, a = Math.cos(t) * rx, b = Math.sin(t) * ry; return [x + a * Math.cos(giro) - b * Math.sin(giro), y + a * Math.sin(giro) + b * Math.cos(giro)]; });
/** Cinta a lo largo de un eje [x, y, medio ancho]: `en(u, v)`, con u de -1 a 1 y v de 0 a 1, y su silueta y su largo. */
export const cinta = (eje: readonly (readonly [number, number, number])[], fino = 10) => {
  const c = contorno(eje.map(([x, y]): Nodo => [x, y]), true, fino), ws = contorno(eje.map(([, , w], i): Nodo => [i, w]), true, fino).map((p) => Math.max(0.08, p[1])), k = c.length - 1, s = [0]; for (let i = 1; i <= k; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const largo = s[k];
  const en: Curva = (u, v) => { const d = Math.max(0, Math.min(1, v)) * largo; let i = 0; while (i < k - 1 && s[i + 1] < d) i++; const f = (d - s[i]) / (s[i + 1] - s[i] || 1), m = (a: number, b: number) => a + (b - a) * f, [ax, ay] = c[i], [bx, by] = c[i + 1], [px, py] = c[Math.max(0, i - 1)], [qx, qy] = c[Math.min(k, i + 2)], tx = m(bx - px, qx - ax), ty = m(by - py, qy - ay), l = Math.hypot(tx, ty) || 1, w = m(ws[i], ws[i + 1]) * u; return [m(ax, bx) - (ty / l) * w, m(ay, by) + (tx / l) * w]; };
  const ancho = (v: number) => { const a = en(-1, v), b = en(1, v); return Math.hypot(a[0] - b[0], a[1] - b[1]); }, vs = Array.from({ length: 41 }, (_, i) => i / 40);
  return { en, largo, ancho, silueta: [...vs.map((v) => en(-1, v)), ...[...vs].reverse().map((v) => en(1, v))] as Pt[] };
};

// ---- celdas: cómo se reparten las plaquitas. Cada celda lleva su lugar (u, v) para poder elegir el tono.
export type Celda = { f: Pt[]; u: number; v: number; i: number; j: number };
/** Hileras a lo largo de una curva: `hileras` de lado a lado, piezas de unos `paso` mm, trabadas como ladrillos. */
export const enHileras = (en: Curva, largo: number, hileras: number, paso: number, semilla: number, o: { v0?: number; v1?: number; traba?: boolean } = {}): Celda[] => { const r = azar(semilla), { v0 = 0, v1 = 1, traba = true } = o, k = Math.max(1, Math.round((largo * (v1 - v0)) / paso)), dv = (v1 - v0) / k, us = Array.from({ length: hileras + 1 }, (_, i) => -1 + (2 * i) / hileras + (i && i < hileras ? r(-0.1, 0.1) / hileras : 0));
  return us.slice(1).flatMap((b, i) => { const a = us[i], m = traba && i % 2 ? 0.5 : 0, cs = [v0, ...Array.from({ length: k - (m ? 0 : 1) }, (_, j) => v0 + dv * (j + (m || 1) + r(-0.17, 0.17))), v1]; return cs.slice(1).map((w, j): Celda => { const q = cs[j], d = () => r(-0.07, 0.07) * dv; return { f: [en(a, q + (j ? d() : 0)), en(a, w), en(b, w + (j < cs.length - 2 ? d() : 0)), en(b, q)], u: (a + b) / 2, v: (q + w) / 2, i, j }; }); }); };
/** Fondo en hileras: `onda` las hace subir y bajar. */
export const enCampo = (x0: number, y0: number, x1: number, y1: number, alto: number, largo: number, semilla: number, onda: (x: number, y: number) => number = () => 0): Celda[] => { const r = azar(semilla), n = Math.round((y1 - y0) / alto), ys = Array.from({ length: n + 1 }, (_, i) => y0 + ((y1 - y0) * i) / n + (i && i < n ? r(-0.1, 0.1) * alto : 0)), p = (x: number, y: number): Pt => [x, y + onda(x, y)];
  return ys.slice(1).flatMap((b, i) => { const a = ys[i], cs = [x0 - r(0, 1) * largo]; while (cs[cs.length - 1] < x1) cs.push(cs[cs.length - 1] + largo * r(0.68, 1.36)); return cs.slice(1).map((w, j): Celda => { const q = cs[j], d = () => r(-0.14, 0.14) * largo; return { f: [p(q + d(), a), p(w + d() * 0.4, a), p(w, b), p(q, b)], u: (q + w) / 2, v: (a + b) / 2, i, j }; }); }); };
/** Pedazos de valva partida: cada semilla se queda con lo que tiene más cerca, así que calzan sin dejar hueco. Las primeras hileras rodean las
 *  figuras; lo demás se reparte al azar, sin juntarse a menos de `paso` mm. */
export const enPedazos = (x0: number, y0: number, x1: number, y1: number, paso: number, semilla: number, figuras: readonly (readonly Pt[])[] = [], hileras = 2): Celda[] => { const r = azar(semilla), q: Pt[] = [], libre = (p: Pt, d: number) => p[0] > x0 - 1 && p[0] < x1 + 1 && p[1] > y0 - 1 && p[1] < y1 + 1 && !figuras.some((f) => dentro(p, f)) && q.every(([x, y]) => Math.hypot(p[0] - x, p[1] - y) > d);
  for (let h = 0; h < hileras; h++) for (const f of figuras) { const o = orilla(f, paso * (0.62 + h * 0.96)); let falta = 0; o.forEach((a, i) => { const b = o[(i + 1) % o.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = falta; while (d < l) { const p: Pt = [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]; if (figuras.every((g) => lejos(p, g) > paso * (0.5 + h * 0.9)) && libre(p, paso * 0.8)) q.push(p); d += paso * r(0.92, 1.25); } falta = d - l; }); }
  for (let t = 0, malo = 0; t < 9000 && malo < 400; t++) { const p: Pt = [r(x0 - 1, x1 + 1), r(y0 - 1, y1 + 1)]; if (libre(p, paso * (t < 3000 ? 1.05 : 0.86))) { q.push(p); malo = 0; } else malo++; }
  return q.map((p, i): Celda => { let f: Pt[] = [[x0 - 2, y0 - 2], [x1 + 2, y0 - 2], [x1 + 2, y1 + 2], [x0 - 2, y1 + 2]]; const cerca = q.map((z) => ({ z, d: Math.hypot(z[0] - p[0], z[1] - p[1]) })).sort((a, b) => a.d - b.d); for (const { z, d } of cerca) { const dx = z[0] - p[0], dy = z[1] - p[1]; if (z === p) continue; if (d > 2 * Math.max(...f.map(([x, y]) => Math.hypot(x - p[0], y - p[1])))) break; const mx = (p[0] + z[0]) / 2, my = (p[1] + z[1]) / 2, o: Pt[] = []; for (let j = 0; j < f.length; j++) { const a = f[j], b = f[(j + 1) % f.length], A = (a[0] - mx) * dx + (a[1] - my) * dy, B = (b[0] - mx) * dx + (b[1] - my) * dy; if (A <= 0) o.push(a); if (A <= 0 !== B <= 0) { const k = A / (A - B); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } f = o; }
    return { f: f.filter((a, j) => { const b = f[(j + 1) % f.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.3; }), u: p[0], v: p[1], i, j: 0 }; }).filter((c) => c.f.length > 2); };
/** Distancia de un punto a un contorno. */
const lejos = ([x, y]: Pt, f: readonly Pt[]) => Math.min(...f.map(([ax, ay], i) => { const [bx, by] = f[(i + 1) % f.length], l = (bx - ax) ** 2 + (by - ay) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l)); return Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t); }));
/** Hoja en cuatro plaquitas (o dos): la junta del medio es el nervio. */
export const enHoja = ([ax, ay]: Pt, [bx, by]: Pt, w: number, partes = 2): Celda[] => { const L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L, g = (t: number) => w * Math.sin(Math.PI * Math.min(1, 0.03 + t * 0.97)) ** 0.8, en = (u: number, t: number): Pt => [ax + (bx - ax) * t + nx * g(t) * u, ay + (by - ay) * t + ny * g(t) * u], q = 3;
  return [-1, 1].flatMap((u) => Array.from({ length: partes }, (_, j): Celda => { const a = j / partes, b = (j + 1) / partes, ts = Array.from({ length: q + 1 }, (_, i) => a + ((b - a) * i) / q); return { f: [en(0, a), en(0, b), ...ts.reverse().map((t) => en(u, t))], u, v: (a + b) / 2, i: u, j }; })); };
export const siluetaHoja = (a: Pt, b: Pt, w: number): Pt[] => { const c = enHoja(a, b, w, 1); return [...c[0].f.slice(2), ...c[1].f.slice(2).reverse()]; };

/** Contorno corrido `d` mm. */
export const orilla = (f: readonly Pt[], d: number): Pt[] => desgasta(f.filter((p, i) => { const z = f[(i + f.length - 1) % f.length]; return Math.hypot(p[0] - z[0], p[1] - z[1]) > 0.05; }), -d);

/** `k` encoge el dibujo hacia su piso `y0`, que queda a la altura `piso`, y `dx` lo corre: así deja libres el zócalo y las conchas de unión.
 *  `mide` lleva una silueta a su medida final, y entre `libre()` y `encaja()` se pega en esa medida: es para el fondo, que rodea las figuras. */
export const mosaico = (semilla: number, k = 1, y0 = 0, piso = y0, dx = 0, junta = 0.2) => {
  const mide = (f: readonly Pt[]) => f.map(([x, y]): Pt => [x * k + dx, (y - y0) * k + piso]); let suelto = false;
  const r = azar(semilla), ps: Puesta[] = [], pon = (f: readonly Pt[], color: string, name: string) => ps.push({ m: [suelto ? f : mide(f)], color, name, orden }); let nivel = '', orden = 0;
  const m = {
    mide, libre: () => { suelto = true; return m; }, encaja: () => { suelto = false; return m; },
    /** Empieza una capa de plaquitas encima de lo anterior. */
    nivel: (name: string) => { nivel = name; orden++; return m; },
    /** Cama de resina: la silueta, crecida `d` mm. */
    cama: (name: string, fs: readonly (readonly Pt[])[], d = 0.3, color = RESINA) => { orden++; for (const f of fs) { const g = d ? orilla(f, d) : f; pon(area(g) < 0 ? [...g].reverse() : g, color, name); } return m; },
    /** Pega plaquitas. `tonos`: un material, o una función que lo elige por el lugar de la pieza. `figura`: se cortan a esa forma. `tapa`: no se pegan las que quedarían debajo. */
    pega: (cs: readonly Celda[], tonos: Tonos | ((c: Celda, azar: () => number) => Tonos | null), o: { figura?: readonly Pt[]; tapa?: readonly (readonly Pt[])[]; junta?: number } = {}) => {
      const j = (o.junta ?? junta) / 2;
      for (const c of cs) { const t = typeof tonos === 'function' ? tonos(c, () => r()) : tonos, z = r(); if (!t) continue; let f = desgasta(c.f, j); if (!sirve(f, c.f)) continue;
        if (o.figura) { f = corta(o.figura, f); if (f.length < 3 || Math.abs(area(f)) < 0.16) continue; }
        // lo que cae en el sangrado de más, o debajo del zócalo, no se pega
        if ((suelto ? f : mide(f)).every(([x, y]) => Math.abs(x) > 28 || y < -28 || y > 12.5) || o.tapa?.some((s) => f.every((p) => dentro(p, s)))) continue;
        const color = t[z < 0.55 ? 0 : z < 0.82 || cs.length < 70 ? 1 % t.length : 2 % t.length]; pon(f, color, `${nivel}, ${material(color)}`); }
      return m; },
    /** Piezas sueltas, ya con su forma. */
    suelta: (fs: readonly (readonly Pt[])[], tonos: Tonos) => { fs.forEach((f, i) => pon(f, tonos[i % tonos.length], `${nivel}, ${material(tonos[i % tonos.length])}`)); return m; },
    /** Lo que quedó entero debajo de una cama de resina no se guarda. */
    capas: () => { const camas = ps.filter((p) => p.color === RESINA), tapada = (p: Puesta) => { const f = p.m[0], c = centro(f), e = camas.filter((k) => k.orden > p.orden); const m = f.flatMap((a, i): Pt[] => { const b = f[(i + 1) % f.length]; return [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]; }); return [c, ...m, ...[0.3, 0.6, 0.85].flatMap((t) => m.map(([x, y]): Pt => [c[0] + (x - c[0]) * t, c[1] + (y - c[1]) * t]))].every((q) => e.some((k) => dentro(q, k.m[0]))); }; return enCapas(ps.filter((p) => !tapada(p)), 0.035); },
  };
  return m;
};
const material = (c: string) => Object.entries(VALVA).find(([, v]) => v.includes(c))?.[0] ?? 'pieza';

// ---- el nombre: cada letra, armada con plaquitas cortadas para ella
const LETRA: Record<string, { w: number; p: Pt[][] }> = {
  T: { w: 0.8, p: [[[-0.4, -0.5], [-0.01, -0.5], [0.02, -0.28], [-0.4, -0.27]], [[0.02, -0.5], [0.4, -0.5], [0.4, -0.27], [0.05, -0.28]], [[-0.11, -0.25], [0.12, -0.25], [0.12, 0.1], [-0.11, 0.14]], [[-0.11, 0.17], [0.12, 0.13], [0.12, 0.5], [-0.12, 0.5]]] },
  U: { w: 0.78, p: [[[-0.39, -0.5], [-0.16, -0.5], [-0.16, -0.12], [-0.39, -0.08]], [[-0.39, -0.05], [-0.16, -0.09], [-0.16, 0.14], [-0.12, 0.23], [-0.27, 0.41], [-0.39, 0.22]], [[-0.1, 0.25], [0.02, 0.29], [0.02, 0.5], [-0.14, 0.49], [-0.25, 0.43]], [[0.05, 0.29], [0.12, 0.24], [0.27, 0.42], [0.15, 0.49], [0.05, 0.5]], [[0.14, 0.21], [0.16, 0.14], [0.16, -0.14], [0.39, -0.11], [0.39, 0.22], [0.29, 0.4]], [[0.16, -0.5], [0.39, -0.5], [0.39, -0.14], [0.16, -0.17]]] },
  M: { w: 1, p: [[[-0.5, -0.5], [-0.28, -0.5], [-0.28, -0.02], [-0.5, 0.02]], [[-0.5, 0.05], [-0.28, 0.01], [-0.28, 0.5], [-0.5, 0.5]], [[-0.25, -0.5], [-0.17, -0.5], [-0.01, -0.13], [-0.01, 0.3], [-0.1, 0.3], [-0.25, -0.08]], [[0.02, -0.13], [0.17, -0.5], [0.25, -0.5], [0.25, -0.08], [0.11, 0.3], [0.02, 0.3]], [[0.28, -0.5], [0.5, -0.5], [0.5, 0.0], [0.28, -0.05]], [[0.28, -0.02], [0.5, 0.03], [0.5, 0.5], [0.28, 0.5]]] },
  B: { w: 0.74, p: [[[-0.37, -0.5], [-0.15, -0.5], [-0.15, -0.06], [-0.37, -0.02]], [[-0.37, 0.01], [-0.15, -0.03], [-0.15, 0.5], [-0.37, 0.5]], [[-0.12, -0.5], [0.12, -0.5], [0.08, -0.3], [-0.12, -0.3]], [[0.15, -0.5], [0.31, -0.39], [0.32, -0.18], [0.2, -0.06], [0.08, -0.14], [0.11, -0.28]], [[-0.12, -0.1], [0.06, -0.11], [0.18, -0.03], [0.07, 0.1], [-0.12, 0.1]], [[0.21, -0.02], [0.35, 0.1], [0.37, 0.33], [0.2, 0.49], [0.12, 0.3], [0.14, 0.2], [0.1, 0.1]], [[-0.12, 0.3], [0.09, 0.3], [0.17, 0.5], [-0.12, 0.5]]] },
  E: { w: 0.68, p: [[[-0.34, -0.5], [-0.12, -0.5], [-0.12, -0.03], [-0.34, 0.02]], [[-0.34, 0.05], [-0.12, 0], [-0.12, 0.5], [-0.34, 0.5]], [[-0.09, -0.5], [0.34, -0.5], [0.32, -0.28], [-0.09, -0.29]], [[-0.09, -0.11], [0.26, -0.11], [0.27, 0.1], [-0.09, 0.1]], [[-0.09, 0.29], [0.33, 0.28], [0.34, 0.5], [-0.09, 0.5]]] },
  S: { w: 0.72, p: [[[0.14, -0.5], [0.34, -0.4], [0.25, -0.2], [0.1, -0.29]], [[-0.1, -0.5], [0.11, -0.5], [0.07, -0.3], [-0.04, -0.29]], [[-0.13, -0.49], [-0.07, -0.28], [-0.1, -0.2], [-0.2, -0.04], [-0.35, -0.15], [-0.35, -0.34]], [[-0.07, -0.19], [0.2, -0.07], [0.11, 0.12], [-0.17, -0.02]], [[0.23, -0.06], [0.36, 0.08], [0.36, 0.32], [0.17, 0.48], [0.1, 0.29], [0.14, 0.14]], [[-0.1, 0.29], [0.07, 0.3], [0.14, 0.5], [-0.12, 0.5]], [[-0.36, 0.36], [-0.25, 0.18], [-0.13, 0.28], [-0.15, 0.5]]] },
};
const palabra = (t: string, y: number, alto: number, aire = 0.2): Pt[][] => { const cs = [...t]; let x = -(cs.reduce((s, c) => s + LETRA[c].w, 0) + aire * (cs.length - 1)) / 2;
  return cs.flatMap((c) => { const l = LETRA[c], cx = x + l.w / 2; x += l.w + aire; return l.p.map((f) => f.map(([a, b]): Pt => [(cx + a) * alto, y + b * alto])); }); };

// ---- lo que encaja
/** Van capa por capa, para que cada una conserve su nombre. */
const suelta = (name: string, color: string, fs: readonly (readonly Pt[])[]): Layer[] => enCapas([{ m: fs, color, name, orden: 1 }]);
const conFilo = (name: string, fill: string, color: string, w: number, ...d: string[]): Layer => drawing(d.join(''), [56, 56], { name, fill, stroke: w, strokeColor: color } as Partial<ShapeLayer>);
const linea = (f: readonly Pt[]) => `M${f.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;
/** Cuenta, o su agujero: un punto del ancho de la línea. */
const cuenta = (x: number, y: number) => `M${n(x)} ${n(y)}h.01`;
const LADOS = [-25, 25], Y = 3.2, corre = (f: readonly Pt[], x: number, y: number) => f.map(([a, b]): Pt => [a + x, b + y]);

// una valva de mullu vista de frente, con una espina en cada costilla
const COSTILLAS = 9, valva = (u: number, v: number): Pt => { const t = (u * 154 * Math.PI) / 180; return [Math.sin(t) * 4.5 * v, -4.5 + (4.5 + 0.5 + Math.cos(t) * 4.6) * v]; };
/** El filo de una costilla: se redondea y termina en su espina. */
const filo = (a: number, w: number): Pt[] => [valva(a + w, 1), valva(a + w * 0.78, 1.055), valva(a + w / 2, 1.14), valva(a + w * 0.22, 1.055), valva(a, 1)];
const VALVAS = Array.from({ length: COSTILLAS }, (_, i) => { const w = 2 / COSTILLAS, a = -1 + i * w, q = i % 2 ? 0.035 : -0.035;
  return [[0.2, 0.46 + q], [0.46 + q, 0.73 - q], [0.73 - q, 1]].map(([v, h], j): Pt[] => [valva(a, v), valva(a + w, v), ...(j > 1 ? filo(a, w) : [valva(a + w, h), valva(a, h)])]); });
const OREJA: Pt[] = [[-2.1, -5.5], [2.1, -5.5], [1.5, -4.35], [0.5, -3.95], [-0.5, -3.95], [-1.5, -4.35]];
const CONCHA = [...Array.from({ length: COSTILLAS }, (_, i): Pt[] => filo(-1 + (2 * i) / COSTILLAS, 2 / COSTILLAS).reverse().slice(0, 4)).flat(), valva(1, 1), [2.1, -4.6], [2.1, -5.5], [-2.1, -5.5], [-2.1, -4.6]] as Pt[];
const SARTA = `h9a2.6 2.6 0 0 1 0 5.2h-9a2.6 2.6 0 0 1 0-5.2z`;
/** Lo que ocupan los motivos de unión: el fondo de cada pieza los rodea, como a cualquier otra figura. */
export const UNION: readonly (readonly Pt[])[] = [...LADOS.map((x) => corre(orilla(CONCHA, 0.8), x, Y)), [[-7.4, -29], [7.4, -29], [7.4, -23.4], [5.6, -22], [-5.6, -22], [-7.4, -23.4]]];
/** ¿Toca un motivo de unión? Ahí no va nácar, que se confunde con su filo. */
export const juntoAUnion = ({ u, v }: Celda) => v < -19 ? Math.abs(u) < 9.5 : Math.abs(u) > 16.5 && v > -6;

/** Lo que se repite igual en las piezas de Tumbes para que encajen en cuadrícula: en cada costado, media valva de mullu con sus espinas, en su
 *  propia cama de resina; arriba y abajo, media sarta de cuentas largas y un disco; abajo, el zócalo de resina con la fila de cuentas (una cada
 *  2 mm, y los colores se repiten cada 10) y el nombre en plaquitas. */
export const union = (): Layer[] => {
  const en = (fs: readonly (readonly Pt[])[]) => LADOS.flatMap((x) => fs.map((f) => corre(f, x, Y))), hilo = (de: readonly number[]) => Array.from({ length: 6 }, (_, i) => de.map((k) => cuenta(-29 + i * 10 + k * 2, 14))).flat(), letras = palabra('TUMBES', 18.85, 4.6);
  const pico = (s: 1 | -1) => Array.from({ length: 13 }, (_, i): Pt[] => { const x = -30 + i * 5 + (s > 0 ? 0 : 2.5), a = 18.9 + s * 2.6, b = 18.9 - s * 2.5; return [[x - 2.3, a], [x + 2.3, a], [x + 0.15, b], [x - 0.15, b]]; });
  return [
    ...[conFilo('Concha de unión, cama', RESINA, VALVA.nacar[0], 0.5, ...en([orilla(CONCHA, 0.55)]).map((f) => `${linea(f)}z`)), ...suelta('Concha de unión, nácar', VALVA.nacar[0], en([OREJA, ...VALVAS.map((c) => desgasta(c[0], 0.1))])), ...suelta('Concha de unión, coral', VALVA.naranja[1], en(VALVAS.map((c) => desgasta(c[1], 0.1)))), ...suelta('Concha de unión, mullu', VALVA.rojo[0], en(VALVAS.map((c) => desgasta(c[2], 0.1))))],
    capa('Zócalo', RESINA, 'M-29 12.4H29V29H-29z'), trazo('Zócalo, cuentas de nácar', VALVA.nacar[0], 1.85, ...hilo([0, 2, 4])), trazo('Zócalo, cuentas de mullu', VALVA.naranja[0], 1.85, ...hilo([1])), trazo('Zócalo, cuentas verdes', VALVA.agua[0], 1.85, ...hilo([3])), trazo('Zócalo, agujeros', RESINA, 0.6, ...hilo([0, 1, 2, 3, 4])),
    conFilo('Sarta de unión, cama', RESINA, VALVA.nacar[0], 0.45, ...LADOS.map((y) => `M-4.5 ${n(y - 2.6)}${SARTA}`)), trazo('Sarta de unión, cuentas largas', VALVA.agua[0], 2.7, ...LADOS.flatMap((y) => [-1, 1].map((s) => `M${s * 3.7} ${y}H${s * 5}`))), trazo('Sarta de unión, disco', VALVA.rojo[0], 3.7, ...LADOS.map((y) => cuenta(0, y))), trazo('Sarta de unión, agujero', RESINA, 1.1, ...LADOS.map((y) => cuenta(0, y))),
    ...suelta(NOMBRE, VALVA.nacar[0], letras.filter((_, i) => i % 3 !== 1)), ...suelta(`${NOMBRE}, otro tono`, VALVA.nacar[2], letras.filter((_, i) => i % 3 === 1)),
    // en su lugar, dientes encontrados, una plaquita cada uno
    ...[...suelta(FRANJA, VALVA.rojo[0], pico(1)), ...suelta(`${FRANJA}, verde`, VALVA.agua[0], pico(-1))].map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: una hilera de plaquitas de mullu cortadas a mano, ninguna igual a la de al lado. */
export const conFoto = (p: Pieza): Made => {
  const r = azar(9), sitios = alrededor(p, 2.7), j = () => r(-0.12, 0.12), tonos = [VALVA.rojo[0], VALVA.naranja[0], VALVA.coral[0], VALVA.rojo[1], VALVA.nacar[2]];
  const placas = sitios.map(({ x, y, g, esquina }, i) => { const [a, b] = esquina || g === 90 ? [1.4, esquina ? 1.4 : 1.12] : [1.12, 1.4], cx = esquina ? Math.sign(x) * (Math.abs(x) + 0.5) : x, cy = esquina ? y - 0.5 : y; return { t: (i * 2 + (i % 3)) % 5, f: [[cx - a + j(), cy - b + j()], [cx + a + j(), cy - b + j()], [cx + a + j(), cy + b + j()], [cx - a + j(), cy + b + j()]] as Pt[], esquina: !!esquina, x, y }; });
  const libres = placas.filter((a) => a.esquina || !placas.some((b) => b.esquina && Math.abs(a.x - b.x) < 2.1 && Math.abs(a.y - b.y) < 2.1));
  return { bg: bg({ a: RESINA }), layers: [...tonos.flatMap((c, t) => suelta(`Marco, ${['mullu', 'naranja', 'coral', 'mullu oscuro', 'nácar'][t]}`, c, libres.filter((q) => q.t === t).map((q) => q.f))), ...union(), trazo('Marco, filo', VALVA.nacar[0], 0.6, ...contornoFoto(p, 0.3).map(linea)), foto(p), ...frase(p, VALVA.nacar[0], RESINA)] };
};
/** Solo el título: las letras grandes, un renglón de nácar y otro de coral, sobre un campo de Anadara negra. */
export const titulo = (): Made => {
  const m = mosaico(61), a = palabra('TUM', -11.4, 11.4, 0.17), b = palabra('BES', 2.7, 12.2, 0.2);
  m.nivel('Fondo').pega(enPedazos(-26, -26, 26, 12.4, 3.1, 12, UNION), (_, z) => z() < 0.75 ? VALVA.concha : VALVA.negra, { tapa: UNION }).cama('Cama de las letras', [...a, ...b], 0.55);
  return { bg: bg({ a: RESINA }), layers: [...m.capas(), ...suelta(TITULO, VALVA.nacar[0], a), ...suelta(`${TITULO}, segundo renglón`, VALVA.coral[0], b), ...conTitulo(union())] };
};
