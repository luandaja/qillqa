// Insignias bordadas, como las de especialidad de los scouts: una tela de sarga, el borde «merrow» (la puntada de
// sobrehilado que envuelve el canto, gruesa y en diagonal, de unos 3 mm), un pespunte de adorno y el dibujo en puntada
// satinada, que brilla en franjas. Una insignia de mérito grande mide 57 mm: lo mismo que la cara del botón de 58.
import { CURVE_K, type Layer, type ShapeLayer, type TextLayer } from '../../../botones/model';
import { arc, bg, drawing, ring, shape, text, type Made } from '../../../botones/templates/kit';
import { n, type Pt } from '../_trazos';

type Opts = Partial<ShapeLayer>;

/** Un tono más oscuro (o más claro) del mismo hilo, para el brillo de la sarga y del satinado. */
export const sombra = (hex: string, k = 0.88) => {
  const v = parseInt(hex.slice(1), 16), c = [v >> 16, (v >> 8) & 255, v & 255].map((x) => Math.round(k > 1 ? x + (255 - x) * (k - 1) : x * k));
  return `#${c.map((x) => x.toString(16).padStart(2, '0')).join('')}`;
};
/** Cuánto cambian la sarga (más oscura), las puntadas del merrow y el brillo del satinado. */
const SARGA = 0.94, PUNTADA = 0.72, BRILLO = 1.12, RELIEVE = 0.62;

/** [sarga, merrow, hilo, acento, otro hilo]. Las plantillas se escriben en el primero; la colección los turna. */
const BASES = [
  ['#d6c59c', '#47603b', '#2f3d2a', '#b1452e', '#3c7691'],
  ['#22355a', '#c49d45', '#f1e5c4', '#df8a3d', '#7fb6c8'],
  ['#7a2330', '#e6d5ae', '#f8ecd6', '#e6b44a', '#9cc1a0'],
  ['#2e5944', '#d6b05b', '#f3e8cd', '#de7b56', '#8dbfd4'],
  ['#cfcfc6', '#2c3d62', '#24304c', '#c2562f', '#4e8879'],
] as const;
export const [sarga, merrow, hilo, acento, otro] = BASES[0];
/** Cada tono trae también sus brillos, en el mismo orden: así al cambiar de tono la sarga y el satinado lo siguen. */
export const HILOS: readonly (readonly string[])[] = BASES.map(([s, m, h, a, o]) =>
  [s, m, h, a, o, sombra(s, SARGA), sombra(m, PUNTADA), ...[m, h, a, o].map((c) => sombra(c, BRILLO)), ...[h, a].map((c) => sombra(c, RELIEVE))]);
/** Sarga o satinado: franjas finas en diagonal de un tono apenas distinto. */
export const tejido = (color: string, k = 0.9, tile = 1.1): Opts => ({ surface: { kind: 'pattern', pattern: 'diagonal', b: sombra(color, k), angle: 135, tile } });

/**
 * El borde merrow: un anillo de `w` mm hasta el radio `R`, con las separaciones entre hilos en diagonal (cada `paso` mm).
 * Va en dos capas: el hilo, liso, y encima sus líneas de sombra.
 */
export const borde = (R: number, w: number, color: string, paso = 0.8): Layer[] => {
  const k = Math.round((2 * Math.PI * R) / paso), r = R - w, tilt = 1.1 / R;
  const at = (rad: number, a: number): string => `${Math.round(Math.cos(a) * rad * 10) / 10} ${Math.round(Math.sin(a) * rad * 10) / 10}`;
  const d = Array.from({ length: k }, (_, i) => { const a = (i * 2 * Math.PI) / k; return `M${at(r + 0.25, a)}L${at(R - 0.2, a + tilt)}`; }).join('');
  return [
    ring('circle', 2 * R - w, w, color, { name: 'Merrow' }),
    drawing(d, [2 * R, 2 * R], { name: 'Puntadas del borde', filled: false, stroke: 0.14, strokeColor: sombra(color, PUNTADA) }),
  ];
};

/** El parche redondo entero: merrow y sarga hasta `R`; `pespunte` = radio del pespunte de adorno (0, sin él). */
export const parche = (R: number, o: { tela?: string; hilo?: string; pespunte?: number; ancho?: number; paso?: number } = {}): Layer[] => {
  const tela = o.tela ?? sarga, w = o.ancho ?? 3.2;
  return [
    shape('circle', 2 * (R - w + 0.3), { name: 'Sarga', fill: tela, ...tejido(tela, SARGA, 1) }),
    ...(o.pespunte ? [ring('circle', 2 * o.pespunte, 0.42, o.hilo ?? merrow, { name: 'Pespunte', dash: 1 })] : []),
    ...borde(R, w, o.hilo ?? merrow, o.paso),
  ];
};

/** Letra bordada: bloque grueso con el relieve del hilo (una sombra corta y nítida). */
export const bordada = (t: string, o: Partial<TextLayer>): TextLayer => text(t, {
  font: 'Archivo Black', spacing: 0.3, shadowX: 0, shadowY: 0.34, shadowBlur: 0, shadowColor: sombra(o.color ?? '#000000', RELIEVE), ...o,
});

/** Una figura satinada propia, de puntos en mm. */
export const pieza = (d: string, box: [number, number], color: string, o: Opts = {}) => drawing(d, box, { fill: color, ...tejido(color, BRILLO, 1), ...o });
export const linea = (pts: readonly Pt[]) => `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;

/**
 * La insignia de mérito redonda, en la cara de 58: el logro arriba y la fecha abajo, siguiendo el borde, y el dibujo al
 * centro. Todas las de la colección se arman así: «Logro» y «Fecha» se llaman igual en cada una.
 */
export const insignia = (o: { logro: string; fecha: string; dibujo: Layer[] }): Made => ({
  bg: bg({ a: merrow }),
  layers: [
    ...parche(29, { pespunte: 24.6 }),
    ...o.dibujo,
    arc('round', o.logro, 'top', { name: 'Logro', font: 'Archivo Black', size: 3.8, spacing: 0.45, color: hilo, inset: 6.9, maxW: 60 }),
    arc('round', o.fecha, 'bottom', { name: 'Fecha', font: 'Archivo Black', size: 3.3, spacing: 0.4, color: hilo, inset: 6.9, maxW: 46 }),
  ],
});

/** Texto en arco de radio `r` alrededor de (x, y): arriba se lee por fuera y abajo por dentro, como en el borde. */
export const curva = (t: string, r: number, where: 'top' | 'bottom', o: Partial<TextLayer> & { x?: number; y?: number } = {}, relieve = true): TextLayer => {
  const up = where === 'top', { x = 0, y = 0, ...rest } = o, made = { ...rest, curve: (up ? 1 : -1) * (CURVE_K / r), x, y: y + (up ? -r : r) };
  return relieve ? bordada(t, made) : text(t, { font: 'Archivo Black', spacing: 0.3, ...made });
};
/**
 * En un producto la pieza se achica en las tallas chicas y la impresión pide líneas de al menos `min` mm: la trama va
 * más abierta, las puntadas y el relieve de las letras, más gruesos.
 */
export const grueso = (layers: Layer[], k = 1.6, min = 0.45): Layer[] => layers.map((l) => {
  if (l.type === 'text') return l.shadowY ? { ...l, shadowY: Math.max(l.shadowY, min) } : l;
  if (l.type !== 'shape') return l;
  return { ...l, ...(l.surface ? { surface: { ...l.surface, tile: (l.surface.tile ?? 1) * k } } : {}), ...(l.stroke > 0 ? { stroke: Math.max(l.stroke, min) } : {}) };
});
/** Corre un grupo de capas a otro sitio; con `n`, las que no traen número lo llevan («Sarga 2»). */
export const mover = (layers: Layer[], dx: number, dy: number, k?: number): Layer[] =>
  layers.map((l) => ({ ...l, x: l.x + dx, y: l.y + dy, name: k && !/\d$/.test(l.name) ? `${l.name} ${k}` : l.name }));
