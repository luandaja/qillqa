// El sistema de las colecciones: los mismos tonos y la misma letra en todas, para que un viaje, una ruta y una carrera
// hechos en años distintos se vean de la misma familia. En los imanes cuadrados el paisaje y la carretera llegan a los
// lados siempre a la misma altura: puestos uno junto a otro, siguen de largo.
import type { Layer, ShapeLayer, TextLayer } from '../../botones/model';
import { bg, drawing, shape, text, type Made } from '../../botones/templates/kit';
import { poly, type Pt } from './_trazos';

/** [cielo, lejos, cerca, tierra, claro]. Las plantillas se escriben en el primero. */
export const TONOS = [
  ['#f2b35e', '#dc7f4f', '#a83a2f', '#23305a', '#fbf1dc'],
  ['#bfe0e2', '#6fb0ad', '#2f7470', '#173f47', '#fdf6e3'],
  ['#f4c6c4', '#dd8296', '#a13a5e', '#47204a', '#fdf1e6'],
  ['#e9e0a0', '#a3bb5c', '#4b8446', '#1d4534', '#fbf7e0'],
  ['#a9bde8', '#6d86cc', '#3a4a97', '#1d2350', '#f6efd9'],
  ['#f6e0b5', '#e3ae69', '#c0743c', '#5e3222', '#fff6e2'],
] as const;
export const [cielo, lejos, cerca, tierra, claro] = TONOS[0];

const SANS = 'Space Grotesk Variable';
export const dato = (t: string, o: Partial<TextLayer>) => text(t, { font: SANS, weight: 700, size: 3.5, color: tierra, ...o });
/** Arriba, sobre el cielo: el número de la pieza y la fecha. */
export const cabeza = (numero: string, fecha: string, color: string = tierra, name = 'Número'): Layer[] => [
  dato(numero, { name, x: -16, y: -20.5, maxW: 13, color }),
  dato(fecha, { name: 'Fecha', x: 9.5, y: -20.5, maxW: 26, color }),
];

/* ---------- el horizonte ---------- */

const W = 32, SUELO = 8.5;
/** Las alturas en que el paisaje llega a los lados. */
export const ORILLA = { lejos: -1, cerca: 4 };
/** Un perfil de lado a lado que en los bordes está a `y`, relleno hasta el suelo. */
const perfil = (y: number, pts: readonly Pt[]): Pt[] => [[-W, y], [-25, y], ...pts, [25, y], [W, y], [W, SUELO + 1], [-W, SUELO + 1]];
const BOX: [number, number] = [2 * W, 40];
export const fondoLejos = (pts: readonly Pt[], o: Partial<ShapeLayer> = {}) => drawing(poly(perfil(ORILLA.lejos, pts)), BOX, { name: 'Lejos', fill: lejos, ...o });
export const fondoCerca = (pts: readonly Pt[], o: Partial<ShapeLayer> = {}) => drawing(poly(perfil(ORILLA.cerca, pts)), BOX, { name: 'Cerca', fill: cerca, ...o });
/** Puntos de una curva, para perfiles redondos. */
export const onda = (from: number, to: number, k: number, y: (t: number) => number): Pt[] =>
  Array.from({ length: k + 1 }, (_, i): Pt => [from + ((to - from) * i) / k, y(i / k)]);

/** El imán de viaje: cielo, paisaje y, sobre la tierra, el lugar. */
export const horizonte = (paisaje: Layer[], t: { lugar: string; dato: string; fecha: string; numero: string }, arriba = 'Número'): Made => ({
  bg: bg({ a: cielo }),
  layers: [
    ...paisaje,
    shape('rect', 2 * W, { name: 'Tierra', h: 24, y: SUELO + 12, fill: tierra }),
    text(t.lugar, { name: 'Lugar', font: 'Anton', size: 7.8, spacing: 0.3, color: claro, y: 15.6, maxW: 44 }),
    dato(t.dato, { name: 'Dato', y: 21.3, maxW: 44, color: cielo }),
    ...cabeza(t.numero, t.fecha, tierra, arriba),
  ],
});

/* ---------- la carretera ---------- */

/** La altura en que la carretera cruza los lados, dónde cruza arriba y abajo, y su ancho. */
export const VIA = { y: 9, x: 12, ancho: 10 };
/** La de las rutas con foto: angosta y pegada al borde, para que en cualquier recorrido la foto quede libre. No calza con la otra. */
export const VIA_FINA = { y: 16.5, x: 16.5, ancho: 4 };
const paralela = (pts: readonly Pt[], d: number): Pt[] => pts.map(([x, y], i) => {
  const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
  return [x - ((by - ay) / l) * d, y + ((bx - ax) / l) * d];
});
/** Puntos de una Bézier cúbica tras otra. */
export const curva = (from: Pt, ...tramos: readonly (readonly [Pt, Pt, Pt])[]): Pt[] => {
  let p = from;
  return [from, ...tramos.flatMap(([a, b, c]) => {
    const q = p; p = c;
    return Array.from({ length: 24 }, (_, i): Pt => {
      const t = (i + 1) / 24, u = 1 - t;
      return [0, 1].map((k) => u ** 3 * q[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * c[k]) as unknown as Pt;
    });
  })];
};
/** Las rayas blancas de los costados: separan la pista de un monte tan oscuro como ella. */
export function filos(pts: readonly Pt[], ancho = VIA.ancho): Layer {
  const afuera = ([x, y]: Pt): Pt => (Math.abs(x) >= 25 ? [Math.sign(x) * W, y] : [x, Math.sign(y) * W]), largo = [afuera(pts[0]), ...pts, afuera(pts.at(-1)!)];
  return drawing([1, -1].map((s) => poly([...paralela(largo, s * (ancho * 0.445)), ...paralela(largo, s * (ancho * 0.445 - Math.min(0.4, ancho * 0.065))).reverse()])).join(''), [2 * W, 2 * W], { name: 'Bordes de la pista', fill: claro });
}
/** Asfalto y línea cortada por un recorrido que va de borde a borde. Afuera sigue derecho, y la línea calza con la del imán de al lado. */
export function carretera(pts: readonly Pt[], ancho = VIA.ancho): Layer[] {
  const afuera = ([x, y]: Pt): Pt => (Math.abs(x) >= 25 ? [Math.sign(x) * W, y] : [x, Math.sign(y) * W]);
  const largo: Pt[] = [afuera(pts[0]), ...pts, afuera(pts.at(-1)!)], a = ancho / 2, raya = ancho / 20 + (ancho < VIA.ancho ? 0.05 : 0);
  const at = [0];
  pts.slice(1).forEach(([x, y], i) => at.push(at[i] + Math.hypot(x - pts[i][0], y - pts[i][1])));
  const total = at.at(-1)!, k = Math.max(1, Math.round(total / (ancho < VIA.ancho ? 6.25 : 10))), paso = total / k;
  const punto = (s: number): Pt => {
    const i = Math.max(1, at.findIndex((v) => v >= s - 1e-9)), t = (s - at[i - 1]) / (at[i] - at[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  };
  const rayas = Array.from({ length: k }, (_, j) => {
    const tramo = Array.from({ length: 6 }, (_, i) => punto(paso * (j + 0.25 + i / 10)));
    return poly([...paralela(tramo, raya), ...paralela(tramo, -raya).reverse()]);
  }).join('');
  return [
    drawing(poly([...paralela(largo, a), ...paralela(largo, -a).reverse()]), [2 * W, 2 * W], { name: 'Asfalto', fill: tierra }),
    drawing(rayas, [2 * W, 2 * W], { name: 'Línea', fill: claro }),
  ];
}
