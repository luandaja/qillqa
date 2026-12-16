// Cajamarca: la cerámica cursiva de caolín, la loza blanca de la cultura Cajamarca (550-900 d.C.). Reglas sacadas de S. Watanabe, «La
// cerámica caolín en la cultura Cajamarca», Bulletin IFEA 38-2, 2009 (texto y figuras 5, 6, 7 y 10), y del cuenco MET 1989.314.29:
//  1. fondo de engobe crema o blanco, a veces naranja, muy pulido; se dibuja con solo dos colores, negro (o marrón) y rojo. El naranja y el
//     marrón claro son los otros dos engobes de la loza;
//  2. todo es trazo de pincel hecho de una vez: entra cargado, corre y se levanta en punta. No hay contorno cerrado que después se rellene:
//     la figura ES el manojo de trazos, y el blanco que dejan entre ellos también dibuja;
//  3. lo que sobra se llena con el vocabulario del cuenco: espirales enlazadas, comas en hilera, puntos cargados, líneas paralelas, y el
//     «motivo de radio», rayas gruesas que salen de un centro como los rayos de una rueda;
//  4. el borde lleva rayitas cortas y un zigzag corrido.
// Watanabe describe los motivos y no les da significado; acá tampoco.
import type { Layer } from '../../../botones/model';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pila } from './_orfebre';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const LOZA = { caolin: '#f5ecda', crudo: '#e7d8bb', negro: '#2d1a15', rojo: '#b23a22', naranja: '#e08a3c', marron: '#c99c6a' } as const;
export type Tinta = keyof typeof LOZA;

const gira = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) < 0 ? [...f].reverse() : [...f];
/** Una pincelada. `entra` y `sale`: qué parte del ancho tiene al apoyar y al levantar. */
export const pincel = (pts: readonly Nodo[], w: number, o: { entra?: number; sale?: number; fino?: number; panza?: number } = {}): Pt[] => {
  const c = contorno(pts, true, o.fino ?? 7), k = c.length, iz: Pt[] = [], de: Pt[] = [], e = o.entra ?? 0.7, s = o.sale ?? 0.18, p = o.panza ?? 0.3, f = pts[0][0] * 2.3 + pts[0][1] * 1.7;
  let l = 0; const t = c.map((q, i) => (l += i ? Math.hypot(q[0] - c[i - 1][0], q[1] - c[i - 1][1]) : 0));
  c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], m = Math.hypot(u - a, v - b) || 1, z = t[i] / (l || 1);
    const g = (w / 2) * (z < p ? e + (1 - e) * Math.sin((z / p) * 1.5708) : s + (1 - s) * Math.max(0, Math.cos(((z - p) / (1 - p)) * 1.5708)) ** 0.8) * (1 + 0.07 * Math.sin(z * 9 + f)), nx = -(v - b) / m, ny = (u - a) / m;
    // la entrada y la salida van redondas, como las deja el pelo del pincel
    if (!i) iz.push([x - ny * g * 0.85, y + nx * g * 0.85], [x + nx * g * 0.72 - ny * g * 0.6, y + ny * g * 0.72 + nx * g * 0.6]);
    iz.push([x + nx * g, y + ny * g]); de.push([x - nx * g, y - ny * g]);
    if (i === k - 1 && g > 0.14) iz.push([x + nx * g * 0.7 + ny * g * 0.6, y + ny * g * 0.7 - nx * g * 0.6], [x + ny * g * 0.85, y - nx * g * 0.85]), de.push([x - nx * g * 0.7 + ny * g * 0.6, y - ny * g * 0.7 - nx * g * 0.6]);
    if (!i) de.unshift([x - nx * g * 0.72 - ny * g * 0.6, y - ny * g * 0.72 + nx * g * 0.6]); });
  return gira([...iz, ...de.reverse()]);
};
/** Lleva una lista de puntos a su sitio. */
export const en = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };
/** Mancha: el pincel cargado que se apoya y llena. */
export const mancha = (...pts: Nodo[]): Pt[] => gira(contorno(pts, false, 7));
export const punto = (x: number, y: number, r: number, k = Math.round(12 + r * 4)): Pt[] => Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * 6.2832, m = 1 + (r > 2 ? 0.02 : 0.1) * Math.sin(t * 2 + x * 3 + y); return [x + Math.cos(t) * r * m, y + Math.sin(t) * r * m * 0.94]; });
/** Coma: una hilera de estas hace plumas, escamas, pasto. */
export const coma = (x: number, y: number, g: number, l: number, w = l * 0.42): Pt[] => pincel(en([[0, 0], [0.45, -0.1], [1, 0.22]], x, y, g, l), w, { fino: 3, entra: 0.8, sale: 0.1 });
/** Espiral de una pincelada, de afuera hacia adentro. */
export const espiral = (x: number, y: number, r: number, vueltas = 2.2, g = 0, mano = 1): Nodo[] => { const k = Math.round(vueltas * 9); return Array.from({ length: k + 1 }, (_, i): Nodo => { const t = i / k, a = (g * Math.PI) / 180 + mano * t * vueltas * 6.2832, m = r * (1 - 0.93 * t); return [x + Math.cos(a) * m, y + Math.sin(a) * m]; }); };
/** Dos espirales enlazadas en S, como las del fondo del cuenco. */
export const enlazada = (x: number, y: number, r: number, g = 0): Nodo[] => { const a = espiral(0, 0, r, 1.75, 0, -1).reverse(), b = espiral(0, 0, r, 1.75, 180, -1); return en([...a.map(([u, v]): Nodo => [u - r * 1.02, v]), ...b.map(([u, v]): Nodo => [u + r * 1.02, v])], x, y, g); };
/** Punto del borde del imán, metido `m`, para `t` de 0 a 1; y hacia dónde mira afuera. */
export const borde = (t: number, m: number): { p: Pt; g: number } => { const M = 2.6, a = 25 - M, r = 6.6, q = a - r, lado = q * 2, cu = (Math.PI / 2) * r, total = 4 * (lado + cu); let s = (((t % 1) + 1) % 1) * total, i = 0; while (s > lado + cu) { s -= lado + cu; i++; }
  let x: number, y: number, g: number; if (s <= lado) { x = -q + s; y = -a; g = -90; } else { const z = (s - lado) / r; x = q + Math.sin(z) * r; y = -q - Math.cos(z) * r; g = -90 + (z * 180) / Math.PI; }
  for (let j = 0; j < i; j++) [x, y] = [-y, x]; const G = g + i * 90, f = (G * Math.PI) / 180; return { p: [x + Math.cos(f) * (M - m), y + Math.sin(f) * (M - m)], g: G }; };

/** `talla`, `dx`, `dy`: encoge y corre el dibujo entero. */
export const alfar = (talla = 1, dx = 0, dy = 0) => { const l = pila(0.009); const c = {
  pinta: (nombre: string, tinta: Tinta, fs: readonly (readonly Pt[])[]) => { l.echa(nombre, LOZA[tinta], talla === 1 && !dx && !dy ? fs : fs.map((f) => f.map(([x, y]): Pt => [x * talla + dx, y * talla + dy]))); return c; },
  /** Rayitas del borde y el zigzag que corre por dentro. `abre` = [centro, medio ancho] del tramo donde la orla se levanta (de 0 a 1). */
  labio: (k: number, rayas: Tinta, zig?: Tinta, m = 0, abre: readonly [number, number] = [0, 0]) => { const libre = (t: number) => { const d = Math.abs(t - abre[0]); return Math.min(d, 1 - d) >= abre[1]; };
    c.pinta('Borde, rayitas', rayas, Array.from({ length: k }, (_, i) => i).filter((i) => libre((i + 0.5) / k)).map((i) => { const a = borde((i + 0.5) / k, m - 1.6), b = borde((i + 0.5) / k, m + 2 + 0.5 * Math.sin(i * 2.1)); return pincel([a.p, b.p], 1.15 + 0.2 * Math.sin(i * 1.3), { fino: 2, entra: 1, sale: 0.4 }); }));
    if (zig) { const z = k * 2, tramos: number[][] = [[]], desde = Math.ceil((abre[0] + abre[1]) * z); for (let i = desde; i <= desde + z; i++) { const u = tramos[tramos.length - 1]; if (!libre((i % z) / z)) { if (u.length) tramos.push([]); continue; } u.push(i); if (u.length > 30) tramos.push([i]); }
      c.pinta('Borde, zigzag', zig, tramos.filter((u) => u.length > 1).map((u) => pincel(u.map((i): Nodo => [...borde(i / z, m + (i % 2 ? 2.8 : 3.9)).p]), 0.42, { fino: 2, entra: 0.8, sale: 0.5 }))); } return c; },
  /** El nombre, a pincel. */
  nombre: (s: string, x: number, y: number, alto: number, aire: number, tinta: Tinta, w = alto * 0.235, capa = 'Nombre') => { const ancho = [...s].reduce((a, q) => a + LETRA[q][0] * alto + aire, -aire); let u = x - ancho / 2;
    const fs: Pt[][] = []; for (const q of s) { const [a, ...ts] = LETRA[q]; ts.forEach(([z, ...pts]) => fs.push(pincel(pts.map(([a1, b1, e]): Nodo => e ? [u + a1 * alto, y + (b1 - 0.5) * alto, 1] : [u + a1 * alto, y + (b1 - 0.5) * alto]), w * z, { entra: 0.85, sale: 0.5, fino: 7 }))); u += a * alto + aire; } return c.pinta(capa, tinta, fs); },
  capas: (): Layer[] => l.capas(),
}; return c; };

// ---- letras: cada una de pocas pinceladas, con la entrada cargada
const LETRA: Record<string, [ancho: number, ...trazos: [grueso: number, ...pts: Nodo[]][]]> = {
  C: [0.74, [1.05, [0.74, 0.16], [0.44, 0], [0.12, 0.2], [0.03, 0.56], [0.2, 0.92], [0.48, 1], [0.78, 0.84]]],
  A: [0.84, [1, [0.46, -0.04], [0.28, 0.46], [0.02, 1.02]], [1.1, [0.42, 0], [0.62, 0.5], [0.84, 1]], [0.72, [0.16, 0.66], [0.42, 0.63], [0.7, 0.65]]],
  J: [0.56, [1.08, [0.5, -0.02], [0.52, 0.4], [0.48, 0.8], [0.26, 1.01], [0, 0.86]]],
  M: [1.04, [1, [0.14, 0], [0.08, 0.5], [0, 1.02]], [0.95, [0.14, 0.02], [0.32, 0.42], [0.5, 0.76]], [0.95, [0.9, 0.02], [0.7, 0.4], [0.5, 0.78]], [1.08, [0.9, 0], [0.96, 0.5], [1.04, 1.02]]],
  R: [0.72, [1.05, [0.08, 0], [0.09, 0.5], [0.05, 1.02]], [0.98, [0.06, 0.06], [0.42, 0], [0.64, 0.22], [0.48, 0.46], [0.14, 0.52]], [1, [0.26, 0.5], [0.5, 0.74], [0.76, 1.01]]],
};

const corre = (f: readonly Pt[], ds: readonly Pt[]) => ds.map(([a, b]) => f.map(([x, y]): Pt => [x + a, y + b]));
/** Lo que se repite igual en las piezas de Cajamarca para que encajen en cuadrícula: en cada costado, media pareja de espirales enlazadas
 *  (la otra espiral está en la pieza vecina); abajo, el zócalo de engobe naranja con las rayitas del borde del cuenco, una cada 2,5 mm, y
 *  el nombre siempre a la misma altura; arriba y abajo, pinceladas que pasan de una pieza a la otra. Cada motivo es un solo trazo
 *  corrido a su sitio: el temblor del pincel es el mismo y las mitades calzan. */
export const union = (): Layer[] => {
  const c = alfar(), lados: Pt[] = [[-25, 0], [25, 0]], doble = enlazada(0, 4.6, 2.75);
  c.pinta('Espirales de unión, aire', 'caolin', corre(pincel(doble, 2.5, { entra: 1, sale: 1 }), lados));
  c.pinta('Espirales de unión', 'negro', corre(pincel(doble, 0.95, { entra: 0.8, sale: 0.8 }), lados));
  c.pinta('Zócalo', 'naranja', [[[-29, 12.6], [29, 12.6], [29, 29], [-29, 29]]]);
  c.pinta('Zócalo, rayitas', 'caolin', corre(pincel([[0, 13.4], [0, 15.5]], 1.25, { fino: 2, entra: 1, sale: 0.35 }), Array.from({ length: 23 }, (_, i): Pt => [-27.5 + i * 2.5, 0])));
  c.pinta('Zócalo, línea', 'negro', [[[-29, 12.1], [29, 12.1], [29, 13], [-29, 13]]]);
  // aparte, para que no se fundan con la línea del zócalo, que es del mismo negro
  const n = alfar(); n.pinta('Pinceladas de unión', 'negro', corre(pincel([[0.25, -2.2], [0, 0], [-0.25, 2.2]], 1.3, { fino: 4, entra: 0.7, sale: 0.7, panza: 0.5 }), [-25, 25].flatMap((y) => [-5, -2.5, 0, 2.5, 5].map((x): Pt => [x, y]))));
  const t = alfar(); t.nombre('CAJAMARCA', 0, 19.1, 4, 0.85, 'negro', undefined, NOMBRE);
  // en su lugar, la misma espiral enlazada, en fila
  const b = alfar();
  b.pinta(FRANJA, 'negro', corre(pincel(enlazada(0, 19.1, 2), 0.8, { entra: 0.8, sale: 0.8 }), [-30, -20, -10, 0, 10, 20, 30].map((x): Pt => [x, 0])));
  return [...c.capas(), ...n.capas(), ...t.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};
/** La foto con marco: el borde del cuenco, rayitas cortas que la rodean. */
export const conFoto = (p: Pieza): Made => {
  const marco = alfar(), filo = alfar(), raya = pincel([[0, -1.2], [0, 1.2]], 1.15, { fino: 2, entra: 0.95, sale: 0.4 });
  // la punta gruesa mira hacia afuera
  marco.pinta('Marco, rayitas', 'rojo', alrededor(p, 2.9).filter(({ y, g }) => g !== 90 || y < 0.5 || y > 8.7).map(({ x, y, g, esquina }) => en(raya, x, y, esquina ? (x > 0 ? 45 : -45) : g === 90 ? (x > 0 ? 90 : -90) : 0).map(([a, b]): Pt => [a, b])));
  filo.pinta('Marco, filo', 'negro', contornoFoto(p, 0.3).flatMap((t) => t.slice(1).map(([u, v], i): Pt[] => { const [x, y] = t[i], g = 0.4; return [[Math.min(x, u) - g, Math.min(y, v) - g], [Math.max(x, u) + g, Math.min(y, v) - g], [Math.max(x, u) + g, Math.max(y, v) + g], [Math.min(x, u) - g, Math.max(y, v) + g]]; })));
  return { bg: bg({ a: LOZA.caolin }), layers: [...marco.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, LOZA.negro, LOZA.caolin)] };
};
/** Solo el título: la ciudad en dos renglones, cada letra de pocas pinceladas, uno en negro y otro en rojo. */
export const titulo = (): Made => {
  const c = alfar(), t = alfar();
  c.pinta('Espirales', 'marron', [-1, 1].map((s) => pincel(enlazada(s * 14, -20.6, 1.7), 0.65, { entra: 0.8, sale: 0.8 })));
  c.pinta('Comas', 'naranja', Array.from({ length: 11 }, (_, i) => pincel([[-12.5 + i * 2.5, 8.6], [-12.8 + i * 2.5, 10.8]], 1, { fino: 2, entra: 1, sale: 0.35 })));
  t.nombre('CAJA', 0, -11, 10, 1.7, 'negro', undefined, TITULO); t.nombre('MARCA', 0, 2.2, 7, 1.5, 'rojo', undefined, `${TITULO}, segundo renglón`);
  return { bg: bg({ a: LOZA.caolin }), layers: [...c.capas(), ...t.capas(), ...conTitulo(union())] };
};
