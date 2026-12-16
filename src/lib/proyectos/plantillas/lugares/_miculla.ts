// Tacna: los petroglifos de Miculla, uno de los conjuntos de rocas grabadas más grandes del Perú. Reglas, del estudio de Arqueología Iberoamericana
// 55 (2025) y de sus fotos:
//  1. se graba golpeando y raspando la costra oscura de la roca (granodiorita y andesita) con una punta de piedra: la figura es la mancha clara que queda;
//  2. figuras macizas, «de cuerpo lleno», o un solo trazo grueso; el borde nunca es liso: lo muerden los golpes, y adentro quedan granos sin picar;
//  3. con los siglos el surco vuelve a oscurecerse: en un mismo panel, lo nuevo es crema, lo viejo ocre y lo más viejo anaranjado;
//  4. personas de frente o bailando con las piernas dobladas, cabeza en triángulo con una o más plumas, brazos de los que cuelgan culebras;
//  5. la hoja es el bloque: sus caras, su filo y sus grietas mandan dónde va cada figura. El nombre también va picado.
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { curva, pila, punto } from './_pila';

/** Costra de cada roca: [cara, cara más clara, cara en sombra, grieta, grano claro, grano oscuro]. */
export type Roca = readonly [string, string, string, string, string, string];
export const ROCA = {
  vino: ['#5b2f33', '#744043', '#42222a', '#2a151c', '#9a6258', '#371c23'], negra: ['#2f2c34', '#423d47', '#221f28', '#141219', '#6d5f63', '#1a181f'],
  oxido: ['#8a4128', '#a6553a', '#653020', '#3d1b15', '#c67b52', '#572718'], azul: ['#34414f', '#475868', '#25303d', '#151c26', '#73818b', '#1e2733'],
} as const satisfies Record<string, Roca>;
/** Lo picado, de lo más nuevo a lo más viejo: [color, golpe más claro]. */
export const SURCO = { crema: ['#f2dfbd', '#fff5de'], ocre: ['#dca251', '#f2c579'], naranja: ['#cf6a38', '#e9925c'] } as const;
export type Surco = readonly [string, string];
const NOMBRE = new Map<string, string>(Object.entries(SURCO).flatMap(([k, l]) => l.map((c) => [c, k] as const)));

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0);
const derecho = (f: readonly Pt[]) => (area(f) < 0 ? [...f].reverse() : [...f]);
export const dentro = (x: number, y: number, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };

export const figura = (pts: readonly Nodo[], fino = 4): Pt[] => derecho(contorno(pts, false, fino));
export const disco = (x: number, y: number, r: number, k = 14, ry = r): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
/** Trazo grueso: ancho fijo, o de ancho `a` a ancho `b`. */
export const trazo = (pts: readonly Nodo[], a: number, b = a, fino = 5): Pt[] => { const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [];
  c.forEach(([x, y], i) => { const [p, q] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - p, v - q) || 1, g = (a + ((b - a) * i) / (k - 1)) / 2; iz.push([x - ((v - q) / l) * g, y + ((u - p) / l) * g]); de.push([x + ((v - q) / l) * g, y - ((u - p) / l) * g]); });
  return derecho([...iz, ...de.reverse()]); };
export type Sitio = { x: number; y: number; g?: number; s?: number; espejo?: boolean };
export const pon = (f: readonly Pt[], { x, y, g = 0, s = 1, espejo }: Sitio): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return derecho(f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; })); };
/** Culebra: la prolongación que cuelga de los brazos. */
export const culebra = (x: number, y: number, largo: number, w = 0.9, ondas = 3, ancho = 1.1, lado = 1): Pt[] => trazo(Array.from({ length: ondas * 2 + 1 }, (_, i): Nodo => [x + (i === 0 ? 0 : (i % 2 ? ancho : -ancho) * lado), y + (largo * i) / (ondas * 2)]), w, w * 0.8, 4);

type Cara = { f: readonly Pt[]; tono: 0 | 1 | 2 };
/** ¿Cae bajo las letras del pie? Van a 2,9 del corte y doblan con radio 6,2; `recto` es lo que siguen derecho a cada lado de la esquina. */
const bajoElPie = ([x, y]: Pt, lado: number, recto: number) => { const u = x * lado - 15.9, v = -y - 15.9; return Math.min(u, v) > -recto && Math.max(u, v) > 0 && Math.abs((u > 0 && v > 0 ? Math.hypot(u, v) : Math.max(u, v)) - 6.2) < 1.8; };
/** `lado`: la esquina de arriba donde va el pie (-1 izquierda, 1 derecha); ahí la roca queda lisa. */
export const panel = (roca: Roca, semilla: number, lado = -1, recto = 0) => {
  const p = pila(), r = azar(semilla), de = (c: string) => NOMBRE.get(c) ?? 'de la roca', masa = (c: string) => NOMBRE.has(c) ? `Picado ${NOMBRE.get(c)}` : 'Costra de la roca';
  const llena = (nombre: string, c: string, fs: readonly (readonly Pt[])[]) => p.echa(nombre, masa(c), { fill: c }, fs.map((f) => curva(f, true)));
  const granos = (nombre: string, que: string, c: string, w: number, pts: readonly Pt[]) => p.echa(nombre, `${que} ${de(c)}`, { color: c, w }, pts.map((q) => punto(q, w)));
  const m = {
    capas: p.capas,
    /** Las caras del bloque, su filo a la luz, las grietas y el grano. */
    caras: (cs: readonly Cara[], grietas: readonly (readonly Pt[])[] = [], k = 230) => {
      for (const t of [2, 1] as const) { const fs = cs.filter((c) => c.tono === t); if (fs.length) llena(t === 1 ? 'Cara a la luz' : 'Cara en sombra', roca[t], fs.map((c) => c.f)); }
      if (grietas.length) llena('Grietas', roca[3], grietas);
      const q = (n: number) => Array.from({ length: n }, (): Pt => [r(-27, 27), r(-27, 27)]);
      granos('Grano oscuro', 'Grano', roca[5], 0.34, q(k).filter((g) => !bajoElPie(g, lado, recto))); granos('Grano claro', 'Grano', roca[4], 0.22, q(Math.round(k * 0.8)).filter((g) => !bajoElPie(g, lado, recto))); return m; },
    /** Picar una figura: la mancha con el borde mordido, golpes sueltos alrededor, granos sin picar y golpes hondos, más claros. */
    pica: (nombre: string, s: Surco, fs: readonly (readonly Pt[])[], o: { grano?: number; borde?: number; golpe?: number } = {}) => {
      const q = o.grano ?? 1, z = o.golpe ?? 1, b = o.borde ?? 0.17, golpes: Pt[] = [], finos: Pt[] = [], sueltos: Pt[] = [], sin: Pt[] = [], hondos: Pt[] = [];
      const muerde = (f: readonly Pt[]) => { const out: Pt[] = []; f.forEach(([x, y], i) => { const [u, v] = f[(i + 1) % f.length], l = Math.hypot(u - x, v - y), k = Math.max(1, Math.round(l / 0.62)), nx = (v - y) / (l || 1), ny = -(u - x) / (l || 1);
        for (let j = 0; j < k; j++) { const t = j / k, d = r(-b * 1.7, b); out.push([x + (u - x) * t + nx * d, y + (v - y) * t + ny * d]); if (r() < 0.34 * q) (r() < 0.55 ? golpes : finos).push([x + (u - x) * t + nx * r(0, 0.2), y + (v - y) * t + ny * r(0, 0.2)]); if (r() < 0.13 * q) sueltos.push([x + (u - x) * t + nx * r(0.35, 0.95) * z, y + (v - y) * t + ny * r(0.35, 0.95) * z]); } }); return out; };
      llena(nombre, s[0], fs.map((f) => muerde(derecho(f))));
      for (const f0 of fs) { const f = f0, xs = f.map((p) => p[0]), ys = f.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = Math.round((x1 - x0) * (y1 - y0) * 1.5 * q);
        for (let i = 0; i < n; i++) { const x = r(x0, x1), y = r(y0, y1); if (!dentro(x, y, f)) continue; (i % 5 < 2 ? sin : hondos).push([x, y]); } }
      // dos tamaños de golpe por figura: las chicas se pican con punta más fina
      const [gordo, fino] = z < 0.9 ? [0.32, 0.2] : [0.46, 0.28];
      granos(`${nombre}, golpes`, 'Golpes', s[0], gordo, golpes); granos(`${nombre}, golpes finos`, 'Golpes finos', s[0], fino, [...finos, ...sueltos]); granos(`${nombre}, golpes hondos`, 'Golpes hondos', s[1], gordo, hondos); granos(`${nombre}, grano sin picar`, 'Grano sin picar', roca[0], fino, sin); return m; },
    /** Lo que se dejó sin picar adentro de una figura: ojo, franja, junta. */
    reserva: (nombre: string, fs: readonly (readonly Pt[])[], color = roca[0]) => { llena(nombre, color, fs.map((f) => derecho(f).map(([x, y]): Pt => [x + r(-0.07, 0.07), y + r(-0.07, 0.07)]))); return m; },
    /** T A C N A picado, de trazo grueso. */
    tacna: (y = 18.9, s: Surco = SURCO.crema, h = 5.2, w = 1.65, x = 0) => { const paso = 7.1, ls: Nodo[][][] = [T, A, C, N, A]; return m.pica('Tacna', s, ls.flatMap((l, i) => l.map((t) => trazo(t.map(([a, b, c]): Nodo => { const X = x + (i ? (i - 2) * paso - 0.45 : -1.9 * paso) + (a - 0.5) * h, Y = y + (b - 0.5) * h; return c ? [X, Y, 1] : [X, Y]; }), w, w * 0.94, 3))), { grano: 0.7, borde: 0.1 }); },
  };
  return m;
};
const T: Nodo[][] = [[[-0.02, 0.1, 1], [1.02, 0.06, 1]], [[0.5, 0.1, 1], [0.51, 1.04, 1]]], A: Nodo[][] = [[[0.5, -0.04, 1], [0.04, 1.04, 1]], [[0.46, 0, 1], [0.97, 1.04, 1]], [[0.24, 0.7, 1], [0.78, 0.7, 1]]], C: Nodo[][] = [[[0.94, 0.2], [0.66, 0.04], [0.28, 0.12], [0.08, 0.5], [0.28, 0.9], [0.66, 0.97], [0.95, 0.8]]], N: Nodo[][] = [[[0.1, 1.04, 1], [0.1, -0.02, 1]], [[0.1, 0.05, 1], [0.9, 0.96, 1]], [[0.91, 1.02, 1], [0.91, -0.04, 1]]];
// ---- vocabulario de los paneles
/** Persona de pie en el origen, de 10 de alto: cabeza en triángulo, pluma, tronco macizo. Brazos y piernas, por sus puntos. */
export const persona = (brazos: readonly (readonly Nodo[])[], piernas: readonly (readonly Nodo[])[], plumas: readonly number[] = [0]): Pt[][] => [
  figura([[-1.55, -10.1, 1], [1.55, -10.1, 1], [0.5, -7.4, 1], [-0.5, -7.4, 1]]), trazo([[0, -8], [0, -3.2]], 1.5, 1.9), ...brazos.map((b) => trazo([[0, -6.9], ...b], 0.95, 0.75)), ...piernas.map((b) => trazo([[0, -3.6], ...b], 1.25, 0.8)),
  ...plumas.map((g) => trazo([[g * 0.25, -9.8], [g * 0.9, -11.6], [g * 1.3, -13.2 + Math.abs(g) * 0.4]], 0.6, 0.85))];
/** Piernas abiertas de frente, y piernas dobladas del que baila. */
export const QUIETO: Nodo[][] = [[[-1.1, -1.8], [-1.5, 0, 1], [-2.6, 0.1, 1]], [[1.1, -1.8], [1.5, 0, 1], [2.6, 0.1, 1]]], BAILA: Nodo[][] = [[[1.5, -2.6, 1], [0.1, -0.6, 1], [1.3, 0, 1]], [[-0.4, -2.8], [2.6, -1.9, 1], [2, 0.3, 1], [3.2, 0.5, 1]]];
/** Camélido de perfil, de 11 de largo: cuello erguido, dos orejas, cola levantada. */
export const CAMELIDO: Pt[][] = [figura([[-4.2, -5.6], [-1, -6], [2.6, -6.2], [4.2, -5], [3.4, -3], [0, -2.8], [-3.2, -2.9], [-4.6, -4]]), trazo([[2.8, -4.6], [4.6, -7.4], [5, -10.4]], 2.2, 1.3), figura([[4.2, -10], [4.4, -11.4], [6, -11.4], [7.8, -10.6, 1], [7.6, -9.8, 1], [5.6, -9.4]]), trazo([[4.9, -11], [4.4, -13, 1]], 0.7, 0.5), trazo([[5.5, -11], [5.8, -13, 1]], 0.7, 0.5), trazo([[-4, -5], [-5.6, -6.2], [-6, -7.6]], 0.9, 0.6), ...[-3.6, -2, 1.6, 3.2].map((x, i) => trazo([[x, -3.4], [x + (i % 2 ? 0.5 : -0.5), -1.6], [x + (i % 2 ? 0.7 : -0.3), 0.2]], 1, 0.75))];
/** Grieta de la roca: cuña angosta que se quiebra por los puntos. */
export const grieta = (pts: readonly Pt[], w = 0.5): Pt[] => { const k = pts.length; const f = pts.map(([x, y], i): Pt => [x, y + (w * Math.sin((Math.PI * (i + 0.4)) / k)) / 2]), g = pts.map(([x, y], i): Pt => [x, y - (w * Math.sin((Math.PI * (i + 0.4)) / k)) / 2]); return [...f, ...g.reverse()]; };
