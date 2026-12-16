// Quillabamba: la cushma matsigenka, la túnica de algodón de la gente del Urubamba y La Convención. Cómo se hace, según G. Shepard
// («Gift of the Spider Woman», 2006) y fotos de cushmas y bolsas (tsagi) de Timpía y Poyentimari (catálogo de la Reserva Comunal
// Machiguenga, GIZ 2016):
//   · algodón crudo con franjas pardo rojizas; el pardo sale de la corteza del potsotaroki (Tapirira guianensis), no del achiote;
//   · en la del hombre las franjas van paradas, en la de la mujer van echadas; y hay la toda parda, la «cushma de venado»;
//   · el dibujo se traza primero con una raíz amarilla y encima se pasa barro negro: por eso cada línea negra deja ver su filo amarillo;
//   · todo es línea recta y quiebre, parejo de grueso, con sus líneas paralelas que lo repiten; las figuras se arman igual, sin curvas;
//   · el rojo del achiote no tiñe la tela: acá entra poco, como acento.
// Los chamanes dicen que esos dibujos los dan los Sangariite, espíritus guardianes (Shepard). La geometría de acá es propia: no copia
// ninguna cushma ni dice nada de lo que significan las suyas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, type Pt } from './_dibujo';
import { acolchado, hebras, puntos } from './_bordado';
import { contornoFoto, foto, frase, type Pieza } from './_marco';

export const CUSHMA = { algodon: '#ecdfc2', blanco: '#fbf5e6', corteza: '#7c3822', pardo: '#b06d3c', barro: '#211713', raiz: '#e8a72c', achiote: '#d23c1c' } as const;
const C = CUSHMA;

const derecha = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) < 0 ? [...f].reverse() : f;
export const pano = (nombre: string, color: string, formas: readonly (readonly Pt[])[], canto?: string, w = 0.5): Layer[] => acolchado(nombre, color, formas.map(derecha)).map((l) => canto ? ({ ...l, stroke: w, strokeColor: canto }) as Layer : l);
export const raya = (nombre: string, color: string, w: number, lineas: readonly (readonly Pt[])[], dash = 0): Layer[] => lineas.length ? hebras(nombre, color, w, lineas, dash) : [];
export const semillas = (nombre: string, color: string, w: number, pts: readonly Pt[]): Layer[] => puntos(nombre, color, w, pts);
const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const cierra = (f: readonly Pt[]): Pt[] => [...f, f[0], f[1]];
export const mueve = (f: readonly Pt[], x: number, y: number, g = 0, s = 1, espejo = false): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u, v]): Pt => { const U = espejo ? -u : u; return [x + U * c - v * q, y + U * q + v * c]; }); };
export const espejo = (f: readonly Pt[]): Pt[] => f.map(([x, y]): Pt => [-x, y]);

/** La línea: primero la raíz amarilla, corrida un pelo; encima el barro negro. */
export const barro = (nombre: string, w: number, lineas: readonly (readonly Pt[])[], color: string = C.barro): Layer[] => [
  ...raya(`${nombre}, raíz amarilla`, C.raiz, w + 0.14, lineas.map((l) => l.map(([x, y]): Pt => [x + Math.min(0.2, w * 0.34), y + Math.min(0.2, w * 0.34)]))), ...raya(`${nombre}, barro`, color, w, lineas)];

/** El mismo contorno, metido `d` hacia adentro: la línea que repite a la línea. */
export const eco = (f: readonly Pt[], d: number): Pt[] => { const g = derecha(f), k = g.length; return g.map((p, i): Pt => { const a = g[(i + k - 1) % k], b = g[(i + 1) % k], l1 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, l2 = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, n1: Pt = [-(p[1] - a[1]) / l1, (p[0] - a[0]) / l1], n2: Pt = [-(b[1] - p[1]) / l2, (b[0] - p[0]) / l2], m = 1 + n1[0] * n2[0] + n1[1] * n2[1], q = d / Math.max(0.5, m); return [p[0] + (n1[0] + n2[0]) * q, p[1] + (n1[1] + n2[1]) * q]; }); };
export const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
/** Corta líneas rectas al contorno de una figura. */
export const corta = (lineas: readonly (readonly Pt[])[], f: readonly Pt[], tapa: readonly (readonly Pt[])[] = []): Pt[][] => lineas.flatMap((l) => { const out: Pt[][] = [[]], cabe = (p: Pt) => dentro(p, f) && !tapa.some((t) => dentro(p, t));
  l.slice(1).forEach((b, i) => { const a = l[i], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.15)); for (let j = i ? 1 : 0; j <= k; j++) { const p: Pt = [a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k], o = out[out.length - 1];
    if (!cabe(p)) { if (o.length) out.push([]); continue; } if (o.length > 1 && j > 1 && j <= k) { if (o.length > 1 && j !== 1) { const u = o[o.length - 2], v = o[o.length - 1]; if (Math.abs((v[0] - u[0]) * (p[1] - u[1]) - (v[1] - u[1]) * (p[0] - u[0])) < 1e-6) { o[o.length - 1] = p; continue; } } } o.push(p); } });
  return out.filter((o) => o.length > 1 && Math.hypot(o[0][0] - o[o.length - 1][0], o[0][1] - o[o.length - 1][1]) > 0.4 || o.length > 2); });

/** Dibujo de franja: quiebres que entran de un lado y del otro y se traban, cada uno con su línea de adentro. De `y0` a `y1`, entre `x0` y `x1`. */
export const traba = (x0: number, x1: number, y0: number, y1: number, H = 4.4): Pt[][] => { const W = x1 - x0, l: Pt[][] = [];
  for (let k = -1; y0 + k * H < y1 + H; k++) for (const s of [0, 1]) { const y = y0 + (k + s * 0.5) * H, X = (u: number) => (s ? x1 - u * W : x0 + u * W); l.push([[X(0), y], [X(0.7), y + H * 0.5], [X(0), y + H]], [[X(0), y + H * 0.27], [X(0.34), y + H * 0.5], [X(0), y + H * 0.73]]); }
  return corta(l, caja(x0 - 0.01, y0, W + 0.02, y1 - y0)); };

/** La tela: algodón con sus franjas paradas (hombre) o echadas (mujer) y el hilo de la urdimbre apenas visible. */
export const tela = (franjas: readonly (readonly [desde: number, ancho: number, color: keyof typeof CUSHMA])[], parada: boolean, hilo: string, semilla: number): Layer[] => {
  const r = azar(semilla), gira = (f: readonly Pt[]): Pt[] => parada ? [...f] : f.map(([x, y]): Pt => [y, x]), m = new Map<keyof typeof CUSHMA, Pt[][]>();
  for (const [a, w, c] of franjas) m.set(c, [...(m.get(c) ?? []), gira(caja(a, -28, w, 56))]);
  return [...[...m].flatMap(([c, f]) => pano(`Franjas, ${c}`, C[c], f)), ...raya('Hilo de la urdimbre', hilo, 0.13, Array.from({ length: 70 }, (_, i) => { const x = -27.6 + i * 0.8, y = r(-28, 6), l = r(12, 30); return gira([[x, y], [x, y + l]]); }))];
};

// Letra de quiebre, en un cuadro de 4 × 6: puro trazo recto, como el dibujo de la tela.
const L: Record<string, [number, Pt[][]]> = {
  Q: [4.2, [[[1.2, 0], [3, 0], [4.2, 1.5], [4.2, 4.5], [3, 6], [1.2, 6], [0, 4.5], [0, 1.5], [1.2, 0], [1.6, 0]], [[2.5, 4], [4.4, 6.7]]]], U: [3.8, [[[0, 0], [0, 4.6], [1.1, 6], [2.7, 6], [3.8, 4.6], [3.8, 0]]]], I: [0, [[[0, 0], [0, 6]]]], L: [2.9, [[[0, 0], [0, 6], [2.9, 6]]]],
  A: [4.2, [[[0, 6], [0, 2.4], [2.1, 0], [4.2, 2.4], [4.2, 6]], [[0, 4], [4.2, 4]]]], B: [3.7, [[[0, 3], [2.6, 3], [3.5, 2.2], [3.5, 0.9], [2.6, 0], [0, 0], [0, 6], [2.7, 6], [3.7, 5.1], [3.7, 3.9], [2.6, 3]]]], M: [4.8, [[[0, 6], [0, 0], [2.4, 3], [4.8, 0], [4.8, 6]]]],
};
/** Las líneas de un nombre centrado; `fina` angosta la letra. */
const letras = (s: string, y: number, h: number, sep = 2, fina = 1): Pt[][] => { // dos palos parados juntos piden más aire que una L con una A
  const q = h / 6, k = q * fina, aire = (i: number) => sep + ({ UI: 0.6, IL: 0.6, LA: 0.1, LL: 0, AM: 0.4, BA: 0.2, MB: 0.4 }[s.slice(i, i + 2)] ?? 0), total = [...s].reduce((a, c, i) => a + L[c][0] + (i < s.length - 1 ? aire(i) : 0), 0) * k; let x = -total / 2;
  return [...s].flatMap((c, i) => { const x0 = x; x += (L[c][0] + aire(i)) * k; return L[c][1].map((f) => f.map(([a, b]): Pt => [x0 + a * k, y + b * q])); }); };

/** Las mismas capas, achicadas y corridas. */
export const lleva = (ls: readonly Layer[], s: number, dx = 0, dy = 0): Layer[] => (ls as ShapeLayer[]).map((l) => ({ ...l, w: 56 * s, h: 56 * s, x: dx, y: dy, stroke: Math.round(l.stroke * s * 100) / 100 }));

const ROMBO: Pt[] = [[-4.8, 0], [-2.7, -5.2], [2.7, -5.2], [4.8, 0], [2.7, 5.2], [-2.7, 5.2]], CHICO: Pt[] = [[-4.6, 0], [-2.5, -2.8], [2.5, -2.8], [4.6, 0], [2.5, 2.8], [-2.5, 2.8]];
const en = (f: readonly Pt[], ps: readonly Pt[]) => ps.map(([x, y]) => mueve(f, x, y));
/** Línea quebrada de borde a borde: un diente cada 2,5 mm, así sigue igual en la pieza de al lado. */
const quiebre = (arriba: number, abajo: number): Pt[] => Array.from({ length: 47 }, (_, i): Pt => [-28.75 + i * 1.25, i % 2 ? arriba : abajo]);
/** Lo que se repite igual en las piezas de Quillabamba para que encajen en cuadrícula: en cada costado medio rombo de líneas que repiten a la
 *  línea, y otro más chico arriba y abajo. El zócalo es una franja de barro negro con una cinta de algodón en quiebres y el nombre. */
export const union = (): Layer[] => {
  const lados: Pt[] = [[-25, 5.5], [25, 5.5]], techo: Pt[] = [[0, -25], [0, 25]], anillos = (nombre: string, f: Pt[], ps: Pt[], ds: readonly (readonly [number, string])[]) => [...pano(nombre, C.barro, en(f, ps), C.raiz, 0.5), ...ds.flatMap(([d, c], i) => pano(`${nombre}, vuelta ${i + 1}`, c, en(eco(f, d), ps)))];
  const hueco = [...pano(FRANJA, C.corteza, [caja(-29, 16.4, 58, 5.2)]), ...barro(`${FRANJA}, quiebres`, 0.5, traba(16.9, 21.1, -30, 30, 5).map((l) => l.map(([x, y]): Pt => [y, x])), C.algodon)];
  return [
    ...anillos('Rombo de unión', ROMBO, lados, [[0.95, C.algodon], [1.75, C.barro], [2.35, C.corteza], [3.2, C.raiz]]),
    ...pano('Zócalo', C.barro, [caja(-29, 12.4, 58, 17)]), ...pano('Zócalo, cinta', C.algodon, [caja(-29, 12.9, 58, 2.4)]), ...barro('Zócalo, quiebres', 0.55, [quiebre(13.4, 14.7)]), ...raya('Zócalo, filo', C.raiz, 0.5, [[[-29, 12.4], [29, 12.4]]]),
    ...anillos('Rombo chico de unión', CHICO, techo, [[0.75, C.algodon], [1.35, C.corteza]]),
    ...barro(NOMBRE, 0.74, letras('QUILLABAMBA', 17, 3.6, 2.15), C.blanco),
    ...hueco.map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: la línea quebrada de la cushma, con su raíz amarilla, da la vuelta a la foto. */
export const conFoto = (p: Pieza): Made => {
  const i = p !== 'derecha', d = p !== 'izquierda', K = (n: number) => (n % 2 ? 3.6 : 1.5), tope = p === 'abajo' ? -23 : -14;
  // los dientes van en múltiplos de 1,25: la cuenta sigue en la otra mitad. Al costado paran antes del rombo
  const baja = (s: number): Pt[] => Array.from({ length: -tope }, (_, j): Pt => { const n = tope + j; return [s * (19.6 + K(Math.abs(n))), n * 1.25]; }), arriba: Pt[] = Array.from({ length: 47 }, (_, j) => j - 23).filter((n) => (n >= -16 || !i) && (n <= 16 || !d)).map((n): Pt => [n * 1.25, -17.6 - K(Math.abs(n))]);
  const lineas: Pt[][] = p === 'abajo' ? [baja(-1), baja(1)] : [[...(i ? [...baja(-1).reverse(), [-22.8, -20.8] as Pt] : []), ...arriba, ...(d ? [[22.8, -20.8] as Pt, ...baja(1)] : [])]];
  return { bg: bg({ a: C.barro }), layers: [...barro('Marco, quiebres', 0.65, lineas, C.algodon), ...union(), ...raya('Marco, filo', C.raiz, 0.7, contornoFoto(p, 0.35)), foto(p), ...frase(p, C.blanco, C.barro)] };
};
/** Solo el título: dos renglones de línea quebrada sobre la cushma toda parda, la «de venado». */
export const titulo = (): Made => {
  const ls = [...letras('QUILLA', -16.8, 9.6, 2.5, 0.67), ...letras('BAMBA', -3, 9.6, 2.5, 0.67)];
  return { bg: bg({ a: C.corteza }), layers: [...tela([], true, '#8f4a30', 5), ...raya(`${TITULO}, borde`, C.barro, 3, ls), ...raya(`${TITULO}, raíz amarilla`, C.raiz, 2.2, ls), ...raya(TITULO, C.blanco, 1.5, ls), ...conTitulo(union())] };
};
