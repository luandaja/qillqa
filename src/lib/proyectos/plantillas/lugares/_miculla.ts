// Tacna: los petroglifos de Miculla, uno de los conjuntos de rocas grabadas más grandes del Perú. Reglas, del estudio de Arqueología Iberoamericana
// 55 (2025) y de sus fotos:
//  1. se graba golpeando y raspando la costra oscura de la roca (granodiorita y andesita) con una punta de piedra: la figura es la mancha clara que queda;
//  2. figuras macizas, «de cuerpo lleno», o un solo trazo grueso; el borde nunca es liso: lo muerden los golpes, y adentro quedan granos sin picar;
//  3. con los siglos el surco vuelve a oscurecerse: en un mismo panel, lo nuevo es crema, lo viejo ocre y lo más viejo anaranjado;
//  4. personas de frente o bailando con las piernas dobladas, cabeza en triángulo con una o más plumas, brazos de los que cuelgan culebras;
//  5. la hoja es el bloque: sus caras, su filo y sus grietas mandan dónde va cada figura. El nombre también va picado.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';
import { curva, pila, punto } from './_pila';

/** Costra de cada roca: [cara, cara más clara, cara en sombra, grieta, grano claro, grano oscuro]. */
export type Roca = readonly [string, string, string, string, string, string];
export const ROCA = {
  vino: ['#5b2f33', '#744043', '#42222a', '#2a151c', '#9a6258', '#371c23'], negra: ['#2f2c34', '#423d47', '#221f28', '#141219', '#6d5f63', '#1a181f'],
  oxido: ['#8a4128', '#a6553a', '#653020', '#3d1b15', '#c67b52', '#572718'],
} as const satisfies Record<string, Roca>;
/** Lo picado, de lo más nuevo a lo más viejo: [color, golpe más claro]. */
export const SURCO = { crema: ['#f2dfbd', '#fff5de'], ocre: ['#dca251', '#f2c579'], naranja: ['#cf6a38', '#e9925c'] } as const;
export type Surco = readonly [string, string];
const TINTA = new Map<string, string>(Object.entries(SURCO).flatMap(([k, l]) => l.map((c) => [c, k] as const)));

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
type Golpe = { grano?: number; borde?: number; golpe?: number; /** Cada cuánto se muerde el borde. */ muerde?: number };
/** El picado de unas figuras: la mancha con el borde mordido y sus golpes. */
const pica = (fs: readonly (readonly Pt[])[], r: (a?: number, b?: number) => number, o: Golpe = {}) => {
  const q = o.grano ?? 1, z = o.golpe ?? 1, b = o.borde ?? 0.17, golpes: Pt[] = [], finos: Pt[] = [], sueltos: Pt[] = [], sin: Pt[] = [], hondos: Pt[] = [];
  const mancha = fs.map((f0) => { const f = derecho(f0), out: Pt[] = []; f.forEach(([x, y], i) => { const [u, v] = f[(i + 1) % f.length], l = Math.hypot(u - x, v - y), k = Math.max(1, Math.round(l / (o.muerde ?? 0.62))), nx = (v - y) / (l || 1), ny = -(u - x) / (l || 1);
    for (let j = 0; j < k; j++) { const t = j / k, d = r(-b * 1.7, b); out.push([x + (u - x) * t + nx * d, y + (v - y) * t + ny * d]); if (r() < 0.34 * q) (r() < 0.55 ? golpes : finos).push([x + (u - x) * t + nx * r(0, 0.2), y + (v - y) * t + ny * r(0, 0.2)]); if (r() < 0.13 * q) sueltos.push([x + (u - x) * t + nx * r(0.35, 0.95) * z, y + (v - y) * t + ny * r(0.35, 0.95) * z]); } }); return out; });
  for (const f of fs) { const xs = f.map((p) => p[0]), ys = f.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = Math.round((x1 - x0) * (y1 - y0) * 1.5 * q);
    for (let i = 0; i < n; i++) { const x = r(x0, x1), y = r(y0, y1); if (!dentro(x, y, f)) continue; (i % 5 < 2 ? sin : hondos).push([x, y]); } }
  return { mancha, golpes, finos: [...finos, ...sueltos], hondos, sin };
};
/** `lado`: la esquina de arriba donde va el pie (-1 izquierda, 1 derecha); ahí la roca queda lisa. */
export const panel = (roca: Roca, semilla: number, lado = -1, recto = 0) => {
  const p = pila(), r = azar(semilla); let lleva = (q: Pt): Pt => q;
  const de = (c: string) => TINTA.get(c) ?? 'de la roca', masa = (c: string) => TINTA.has(c) ? `Picado ${TINTA.get(c)}` : 'Costra de la roca';
  const llena = (nombre: string, c: string, fs: readonly (readonly Pt[])[]) => p.echa(nombre, masa(c), { fill: c }, fs.map((f) => curva(f, true)));
  const granos = (nombre: string, que: string, c: string, w: number, pts: readonly Pt[]) => p.echa(nombre, `${que} ${de(c)}`, { color: c, w }, pts.map((q) => punto(q, w)));
  const m = {
    capas: p.capas,
    /** Encoge (`s` a lo ancho, `sy` a lo alto) y corre las figuras que se piquen después; el golpe no cambia de tamaño. */
    acomoda: (s: number, dx: number, dy: number, sy = s) => { lleva = ([x, y]) => [x * s + dx, y * sy + dy]; return m; },
    /** Las caras del bloque, su filo a la luz, las grietas y el grano. */
    caras: (cs: readonly Cara[], grietas: readonly (readonly Pt[])[] = [], k = 140) => {
      for (const t of [2, 1] as const) { const fs = cs.filter((c) => c.tono === t); if (fs.length) llena(t === 1 ? 'Cara a la luz' : 'Cara en sombra', roca[t], fs.map((c) => c.f)); }
      if (grietas.length) llena('Grietas', roca[3], grietas);
      const q = (n: number) => Array.from({ length: n }, (): Pt => [r(-27, 27), r(-27, 13)]);
      granos('Grano oscuro', 'Grano', roca[5], 0.34, q(k).filter((g) => !bajoElPie(g, lado, recto))); granos('Grano claro', 'Grano', roca[4], 0.22, q(Math.round(k * 0.8)).filter((g) => !bajoElPie(g, lado, recto))); return m; },
    /** Picar una figura: la mancha con el borde mordido, golpes sueltos alrededor, granos sin picar y golpes hondos, más claros. */
    pica: (nombre: string, s: Surco, fs: readonly (readonly Pt[])[], o: Golpe = {}) => {
      const z = o.golpe ?? 1, { mancha, golpes, finos, hondos, sin } = pica(fs.map((f) => f.map(lleva)), r, o); llena(nombre, s[0], mancha);
      // dos tamaños de golpe por figura: las chicas se pican con punta más fina
      const [gordo, fino] = z < 0.9 ? [0.3, 0.22] : [0.46, 0.22];
      granos(`${nombre}, golpes`, 'Golpes', s[0], gordo, golpes); granos(`${nombre}, golpes finos`, 'Golpes finos', s[0], fino, finos); granos(`${nombre}, golpes hondos`, 'Golpes hondos', s[1], gordo, hondos); granos(`${nombre}, grano sin picar`, 'Grano sin picar', roca[0], fino, sin); return m; },
    /** Lo que se dejó sin picar adentro de una figura: ojo, franja, junta. */
    reserva: (nombre: string, fs: readonly (readonly Pt[])[], color = roca[0]) => { llena(nombre, color, fs.map((f) => derecho(f.map(lleva)).map(([x, y]): Pt => [x + r(-0.07, 0.07), y + r(-0.07, 0.07)]))); return m; },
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

// ---- lo que hace encajar las piezas
/** T A C N A, de trazo grueso `w`, letras de `h` de alto y `an` de ancho, una cada `paso`; `ajuste` corre la C y la N, que si no se pegan a la última A. */
const tacna = (y: number, h: number, an: number, w: number, paso: number, ajuste = 0): Pt[][] => [T, A, C, N, A].flatMap((l, i) => l.map((t) => trazo(t.map(([a, b, c]): Nodo => { const X = (i - 2) * paso - (i === 2 || i === 3 ? ajuste : 0) + (a - 0.5) * an, Y = y + (b - 0.5) * h; return c ? [X, Y, 1] : [X, Y]; }), w, w * 0.94, 3)));
/** Una sola picadura repetida en cada sitio: así las dos mitades salen del mismo golpe. Cada motivo va en su pila, para que no se funda con otro. */
const sello = (nombre: string, s: Surco, fs: readonly (readonly Pt[])[], ds: readonly Pt[], semilla: number, o: Golpe, fondo?: string): Layer[] => {
  const p = pila(), g = pica(fs, azar(semilla), o), en = (q: readonly Pt[]) => ds.flatMap(([a, b]) => q.map(([x, y]): Pt => [x + a, y + b])), grueso = (o.golpe ?? 1) < 0.9 ? 0.32 : 0.46;
  p.echa(nombre, nombre, { fill: s[0] }, ds.flatMap(([a, b]) => g.mancha.map((f) => curva(f.map(([x, y]): Pt => [x + a, y + b]), true))));
  const pon = (que: string, c: string, w: number, q: readonly Pt[]) => { const n = `${nombre}, ${que}`; if (q.length) p.echa(n, n, { color: c, w }, en(q).map((x) => punto(x, w))); };
  if (o.grano) { pon('golpes', s[0], grueso, [...g.golpes, ...g.finos]); pon('golpes hondos', s[1], grueso, g.hondos); } if (fondo) pon('grano sin picar', fondo, 0.28, g.sin); return p.capas();
};
/** El filo de la roca de abajo: se quiebra igual cada 50 mm. */
const FILO: readonly Pt[] = [[-25, 12.5], [-19, 12.9], [-11.5, 12.2], [-4, 12.7], [5.5, 12.1], [13, 12.8], [20, 12.2]];
const filo = (k = 0): Pt[] => [-50, 0, 50].flatMap((d) => FILO.map(([x, y]): Pt => [x + d, y + k])).filter(([x]) => Math.abs(x) < 34);

const PASOS: readonly Pt[] = [-20, -10, 0, 10, 20].map((x): Pt => [x, 0]);
/** El que baila: las rodillas dobladas, un brazo arriba y otro abajo. */
const BAILARIN = persona([[[1.6, -5.6], [2.9, -7.2, 1]], [[-1.8, -6], [-2.8, -4.4, 1]]], BAILA, [-0.6, 0.6]);
/** Lo que se repite igual en las piezas de Tacna para que encajen en cuadrícula: en cada costado, medio camélido de la caravana (el que sale
 *  por la derecha entra por la izquierda de la pieza vecina); abajo, una sola roca con su grano cada 50 mm y el nombre picado a la misma
 *  altura; arriba y abajo, media culebra tendida. */
export const union = (): Layer[] => {
  const R = ROCA.oxido, z = pila(), r = azar(8), dos: Pt[] = [[-25, 10.5], [25, 10.5]];
  const entra = (n: number) => Array.from({ length: n }, (): Pt => [r(-25, 25), r(14, 28)]), tres = (q: readonly Pt[]) => [-50, 0, 50].flatMap((d) => q.map(([x, y]): Pt => [x + d, y])).filter(([x]) => Math.abs(x) < 28);
  z.echa('Zócalo', 'Zócalo', { fill: R[0] }, [curva([...filo(), [34, 30], [-34, 30]], true)]); z.echa('Zócalo, filo a la luz', 'Zócalo, filo a la luz', { fill: R[1] }, [curva([...filo(0.3), ...filo(1).reverse()], true)]);
  z.echa('Zócalo, grieta', 'Zócalo, grieta', { fill: R[3] }, [curva([...filo(-0.35), ...filo(0.35).reverse()], true)]);
  z.echa('Zócalo, grano oscuro', 'Zócalo, grano oscuro', { color: R[5], w: 0.34 }, tres(entra(46)).map((q) => punto(q, 0.34))); z.echa('Zócalo, grano claro', 'Zócalo, grano claro', { color: R[4], w: 0.24 }, tres(entra(34)).map((q) => punto(q, 0.24)));
  const serpiente = [trazo([...Array.from({ length: 21 }, (_, i): Nodo => [-6.8 + i * 0.58, Math.sin(i * 0.7854) * 1.5]), [5.6, 0.2]], 0.5, 1.35, 2), figura([[4.9, -0.3], [6, -0.75], [7.6, 0.3, 1], [6, 1.15], [4.9, 0.8]], 3)];
  return [...z.capas(),
    ...sello('Camélido de unión', SURCO.ocre, CAMELIDO.map((f) => pon(f, { x: -0.5, y: 0, s: 0.7 })), dos, 5, { borde: 0.06, grano: 0.28, golpe: 0.7, muerde: 0.95 }),
    ...sello('Culebra de unión', SURCO.ocre, serpiente, [[0, -25], [0, 25]], 6, { borde: 0.04, grano: 0, muerde: 0.5 }),
    ...sello(NOMBRE, SURCO.crema, tacna(17.5, 4.7, 4.9, 1.55, 6.9), [[0, 0]], 7, { borde: 0.09, grano: 0.45, golpe: 0.8, muerde: 0.72 }),
    // en su lugar, la fila de los que bailan, cinco por pieza, y entre uno y otro una culebra
    ...[...sello(`${FRANJA}, bailarines`, SURCO.crema, BAILARIN.map((f) => pon(f, { x: -0.4, y: 20.4, s: 0.44 })), PASOS, 9, { borde: 0.01, grano: 0, muerde: 2 }),
      ...sello(`${FRANJA}, culebras`, SURCO.ocre, [culebra(5, 15.3, 4.8, 0.62, 2, 0.6)], [[-30, 0], ...PASOS], 10, { borde: 0.02, grano: 0, muerde: 1.2 })].map((x) => ({ ...x, hidden: true }))];
};

/** La culebra que da la vuelta a la foto: una onda cada 5 mm, que sigue igual en la otra mitad, con un golpe en cada hueco. A los lados acaba encima del camélido. */
const ronda = (p: Pieza): { onda: Pt[][]; golpes: Pt[] } => {
  const K = 2.45, A = 0.85, X = 19.6 + K, Y = -17.6 - K, i = p !== 'derecha', d = p !== 'izquierda', golpes: Pt[] = [];
  const techo = Array.from({ length: 25 }, (_, j) => j - 12).filter((j) => (j > -9 || !i) && (j < 9 || !d)).map((j): Nodo => { const s = j % 2 ? 1 : -1; golpes.push([j * 2.5, Y - s * 1.1]); return [j * 2.5, Y + s * A]; });
  const baja = (s: 1 | -1): Nodo[] => Array.from({ length: 24 }, (_, j) => j - (p === 'abajo' ? 5 : 0)).filter((j) => -17.5 + j * 2.5 < -3).map((j): Nodo => { const q = j % 2 ? -1 : 1, y = -17.5 + j * 2.5; golpes.push([s * (X - q * 1.1), y]); return [s * (X + q * A), y]; });
  const esquina = (s: 1 | -1): Nodo => [s * (X - A * 0.5), Y + A * 0.5];
  const tiras = p === 'abajo' ? [baja(-1), baja(1)] : [[...(i ? [...baja(-1).reverse(), esquina(-1)] : []), ...techo, ...(d ? [esquina(1), ...baja(1)] : [])]];
  return { onda: tiras.map((t) => trazo(t, 1, 1, 4)), golpes };
};
/** La foto con marco: la culebra picada alrededor. */
export const conFoto = (p: Pieza): Made => {
  const { onda, golpes } = ronda(p), grano = panel(ROCA.vino, 15).caras([], [], 90).capas().map((l) => ({ ...l, name: `Marco, ${l.name.toLowerCase()}` })), cero: Pt[] = [[0, 0]];
  return { bg: bg({ a: ROCA.vino[0] }), layers: [...grano, ...sello('Marco, culebra', SURCO.crema, onda, cero, 21, { borde: 0.05, grano: 0.35, golpe: 0.6 }), ...sello('Marco, puntos', SURCO.naranja, golpes.map(([x, y]) => disco(x, y, 0.42, 6)), cero, 22, { borde: 0.04, grano: 0.2, golpe: 0.4 }), ...union(),
    ...sello('Marco, filo', SURCO.crema, contornoFoto(p, 0.15).map((t) => trazo(t.map(([x, y]): Nodo => [x, y, 1]), 0.6)), cero, 23, { borde: 0.04, grano: 0 }), foto(p), ...frase(p, SURCO.crema[0], ROCA.vino[0])] };
};
/** Solo el título: la ciudad picada en grande y, debajo, los que bailan entre los camélidos. */
export const titulo = (): Made => {
  const m = panel(ROCA.negra, 33).caras([{ tono: 1, f: [[-28, -28], [-9, -28], [-12, -22.6], [-20, -19.4], [-28, -18.6]] }, { tono: 2, f: [[28, -28], [17, -28], [19.4, -21], [28, -17]] }], [grieta([[-28, -18.6], [-20, -19.4], [-12, -22.6], [-9, -28]], 0.45)], 170);
  m.pica('Bailarines', SURCO.naranja, [-10, 0, 10].flatMap((x) => BAILARIN.map((f) => pon(f, { x: x - 0.2, y: 10.6, s: 0.8 }))), { borde: 0.06, grano: 0.5, golpe: 0.7 });
  return { bg: bg({ a: ROCA.negra[0] }), layers: [...m.capas(), ...sello(TITULO, SURCO.crema, tacna(-10.2, 13, 6.4, 2.3, 9.1, 0.45), [[0, 0]], 34, { borde: 0.12, grano: 0.9 }, ROCA.negra[0]), ...conTitulo(union())] };
};
