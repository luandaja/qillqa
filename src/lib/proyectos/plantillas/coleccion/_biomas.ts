// Los paisajes de la carretera: follaje, pastos, dunas, roca y nubes, dibujados a partir de fotos de cada región. Todo sale
// de semillas fijas: el mismo imán se dibuja siempre igual. En los lados el terreno llega a y = -1, como en los demás tramos.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { cerca, claro, curva, lejos, tierra } from '../_coleccion';
import type { Adorno } from './_paisaje';
import { abra, apacheta } from './_abra';
import { n, poly, type Pt } from '../_trazos';
export type { Pt };

const BOX: [number, number] = [64, 66];
/** Colores propios de un bioma: no cambian con el tono de la pieza. */
export const VERDE = '#5d8f4c', MONTE = '#35663f', SELVA = '#1f4a33', AGUA = '#62a9ae', OXIDO = '#d4582e', ROSA = '#ea8d92', ROJA = '#b4483b', LAGUNA = '#5b9c86', PIEDRA = '#d0b68f', PAJA = '#e6c273', FIERRO = '#7d9297', LUZ = '#8fb365', BRUMA = '#8fa98a', BARRO = '#b07a45', MADERA = '#5a3218', PIEL = '#7a4526';
/** Los que se quedan como son al cambiar de tono: lo verde es verde y el agua, agua. */
export const PROPIOS: readonly string[] = [VERDE, MONTE, SELVA, AGUA, OXIDO, ROSA, ROJA, LAGUNA, PIEDRA, PAJA, FIERRO, LUZ, BRUMA, BARRO, MADERA, PIEL];
export const capa = (name: string, fill: string, d: string | readonly (readonly Pt[])[], o: Partial<ShapeLayer> & { holes?: boolean } = {}): Layer =>
  drawing(typeof d === 'string' ? d : d.map(poly).join(''), BOX, { name, fill, ...o });
/** Azar con semilla. Lo que se use dentro de `make` se crea ahí: suelto en el archivo sigue de largo y la segunda vez sale otro dibujo. */
export const azar = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;
/** Curva suave y cerrada que pasa por los puntos. */
export const suave = (p: readonly Pt[], k = 6): Pt[] => p.flatMap((b, i) => {
  const a = p[(i - 1 + p.length) % p.length], c = p[(i + 1) % p.length], d = p[(i + 2) % p.length];
  return Array.from({ length: k }, (_, j): Pt => {
    const t = j / k, at = (m: 0 | 1) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3);
    return [at(0), at(1)];
  });
});
/** Trazo que se afina: [x, y, ancho]. */
export const rama = (p: readonly (readonly [number, number, number])[]): Pt[] => {
  const lado = (s: number) => p.map(([x, y, w], i): Pt => {
    const [ax, ay] = p[Math.max(0, i - 1)], [bx, by] = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
    return [x - ((by - ay) / l) * (w / 2) * s, y + ((bx - ax) / l) * (w / 2) * s];
  });
  return [...lado(1), ...lado(-1).reverse()];
};

/** Follaje de hojas menudas dentro de una copa chata por abajo; con `luz`, solo el lado de arriba a la izquierda. */
export function follaje(cx: number, cy: number, rx: number, ry: number, s: number, luz = false): string {
  const r = azar(s), k = Math.round(luz ? rx * 2.6 : rx * 6);
  const bola = () => {
    const a = r() * Math.PI * 2, q = Math.sqrt(r()), x = Math.cos(a) * q, y = Math.sin(a) * q;
    const v = y > 0 ? y * 0.45 : y, m = 0.55 + r() * 0.75;
    return luz ? disco(cx + (x * 0.72 - 0.16) * rx, cy + (v * 0.6 - 0.3) * ry, m * 0.62) : disco(cx + x * rx, cy + v * ry, m);
  };
  return Array.from({ length: k }, bola).join('') + (luz ? '' : poly(suave([[-0.9, 0.1], [-0.5, -0.72], [0.2, -0.84], [0.8, -0.4], [0.92, 0.14], [0.3, 0.34], [-0.4, 0.3]].map(([x, y]): Pt => [cx + x * rx, cy + y * ry]))));
}
/** Cerro o ribera cubierta de árboles: `y` da la altura del terreno y encima van las copas, todas distintas. */
export function dosel(y: (x: number) => number, s: number, alto = 1.5, piso = 18): Pt[] {
  const r = azar(s), copas: [number, number, number][] = [];
  for (let x = -33; x < 33; x += 0.7 + r() * 1.5) copas.push([x, 0.7 + r() * 0.9, alto * (0.35 + r() * 0.65)]);
  const at = (x: number) => y(x) - Math.max(0, ...copas.map(([c, w, h]) => h * Math.sqrt(Math.max(0, 1 - ((x - c) / w) ** 2)))) * Math.min(1, Math.max(0, 25 - Math.abs(x)) / 1.5);
  return [...Array.from({ length: 257 }, (_, i): Pt => [-32 + i / 4, at(-32 + i / 4)]), [32, piso], [-32, piso]];
}
/** Perfil por puntos: entre ellos baja y sube suave. */
export const perfil = (p: readonly Pt[]) => (x: number) => {
  if (x <= p[0][0]) return p[0][1];
  const i = p.findIndex(([a]) => a >= x); if (i < 0) return p.at(-1)![1];
  const [a, b] = [p[i - 1], p[i]], t = (x - a[0]) / (b[0] - a[0]);
  return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t);
};

/** Hoja de palmera o de helecho: un nervio que cae y las hojillas a los dos lados, en un solo contorno. */
export function fronda(x: number, y: number, grados: number, largo: number, caida: number, hojilla: number): Pt[][] {
  const a = (grados * Math.PI) / 180, k = Math.round(largo * 1.7) + 1;
  const en = (t: number): Pt => [x + Math.cos(a) * largo * t, y + Math.sin(a) * largo * t + caida * t * t];
  const lado = (s: 1 | -1) => Array.from({ length: k }, (_, i): Pt[] => {
    const t = (i + 0.9) / (k + 0.4), [px, py] = en(t), [qx, qy] = en(t + 0.01), g = Math.atan2(qy - py, qx - px), l = hojilla * Math.sin(Math.PI * (0.12 + 0.86 * t)) ** 0.7, h = g + s * 0.95;
    return [[px + Math.cos(h) * l, py + Math.sin(h) * l + l * 0.16], [px + Math.cos(g) * 0.3 - Math.sin(g) * 0.16 * s, py + Math.sin(g) * 0.3 + Math.cos(g) * 0.16 * s]];
  }).flat();
  return [[[x, y], ...lado(1), en(1.04), ...lado(-1).reverse()]];
}
/** Corona de hojas en la punta de un tronco. */
export const corona = (x: number, y: number, largo: number, s: number, hojilla = 1.5): Pt[][] => {
  const r = azar(s);
  return [-172, -148, -120, -92, -62, -34, -8, 16, 162].flatMap((g) => fronda(x, y, g + r() * 12 - 6, largo * (0.82 + r() * 0.3), largo * (0.36 + r() * 0.24), hojilla));
};

/** Mata de ichu: hojas finas que se abren desde un punto. */
export const ichu = (x: number, y: number, h: number, s: number, k = 15): Pt[][] => {
  const r = azar(s);
  return Array.from({ length: k }, (_, i) => {
    const t = (i / (k - 1)) * 2 - 1, l = h * (0.72 + r() * 0.36) * (1 - 0.28 * t * t), b = x + t * h * 0.16, dx = t * h * 0.62 + (r() - 0.5) * 0.5;
    return rama([[b, y, 0.34], [b + dx * 0.35, y - l * 0.55, 0.3], [b + dx, y - l + Math.abs(t) * h * 0.2, 0.05]]);
  });
};
/** Vicuña de perfil. `x`, `y`: el piso entre las patas; `k` = mm por unidad (17.4 de alto); `s`: hacia dónde mira. */
export function vicuna(x: number, y: number, k: number, s: 1 | -1) {
  const e = (p: readonly Pt[], q = 5) => suave(p, q).map(([u, v]): Pt => [x + u * k * s, y + v * k]);
  const pata = (u: number, d: number) => e([[u - 0.75, -6], [u + 0.8, -6], [u + 0.52 + d, -3.1], [u + 0.5 + d, -0.3], [u + 0.6 + d, 0], [u - 0.4 + d, 0], [u - 0.3 + d, -3], [u - 0.6, -4.6]]);
  return {
    atras: [pata(-3.4, 0.7), pata(2.5, -0.7)],
    cuerpo: [e([[-5.5, -5.6], [-6, -7.4], [-5.2, -9], [-2.6, -9.5], [0.6, -9.1], [2.5, -9.6], [3.5, -11.4], [4, -13.6], [4, -15.3], [4.9, -16.2], [6.2, -15.7], [7.5, -14.7], [7.5, -14], [6.5, -13.6], [5.6, -13.2], [5.5, -11], [5.4, -8.6], [4.6, -6.2], [3, -5.2], [0, -5.4], [-2.6, -5.8], [-4, -5]]), pata(-4.8, 0), pata(3.7, 0),
      e([[3.9, -15.2], [3.4, -17.2], [4.3, -16.6], [4.7, -15.7]]), e([[4.6, -15.6], [4.7, -17.6], [5.4, -16.6], [5.3, -15.6]])],
    blanco: [e([[5.6, -10.2], [5.5, -8.4], [4.7, -6], [5, -3.9], [3.9, -4.8], [2.4, -5.1], [3.4, -6.6], [4.4, -8.4]]), e([[-3.4, -5.5], [-0.4, -6.2], [2.6, -5.7], [2.4, -5], [-0.4, -5.1]]), e([[6.6, -14.6], [7.6, -14.7], [7.6, -13.9], [6.5, -13.5]])],
  };
}
/** Cactus candelabro: brazos acanalados que suben derechos. Devuelve la planta y sus costillas. */
export function cardon(x: number, y: number, h: number, s: 1 | -1 = 1) {
  const w = h * 0.15, e = (u: number, v: number, g: number) => [x + u * h * s, y + v * h, g * w] as const;
  const brazo = (u: number, alto: number, pie: number) => {
    const eje = curva([0, pie], [[u * 0.7, pie + 0.02], [u, pie - 0.02], [u, pie - 0.16]], [[u, pie - 0.2], [u * 1.02, alto + 0.1], [u * 1.02, alto]]);
    return eje.filter((_, i) => i % 4 === 0).map(([a, b], i, l) => e(a, b, i === l.length - 1 ? 0.42 : i === l.length - 2 ? 0.8 : 0.9));
  };
  const ejes = [[e(0, 0, 1.05), e(0, -0.5, 1.1), e(0.01, -0.94, 0.95), e(0.01, -0.98, 0.7), e(0.01, -1, 0.3)], brazo(-0.27, -0.8, -0.3), brazo(0.25, -0.9, -0.42), brazo(0.44, -0.68, -0.24)];
  return {
    planta: ejes.map(rama),
    costillas: ejes.flatMap((b) => [-0.22, 0.2].map((c) => rama(b.map(([u, v], i) => [u + c * w, v - (i ? 0 : h * 0.05), i === b.length - 1 ? 0.02 : 0.17] as const)))),
  };
}
/** Nube chata: lomos arriba, pareja abajo. */
export const nube = (x: number, y: number, w: number, h: number, s: number): Pt[] => {
  const r = azar(s), lomos = Array.from({ length: Math.round(w / 2.6) }, (): [number, number, number] => [(r() - 0.5) * w * 0.8, w * (0.08 + r() * 0.1), h * (0.45 + r() * 0.55)]);
  return Array.from({ length: 121 }, (_, i): Pt => {
    const u = -w / 2 + (w * i) / 120, env = Math.sqrt(Math.max(0, 1 - ((2 * u) / w) ** 2));
    return [x + u, y - env * h * 0.18 - Math.max(0, ...lomos.map(([c, a, b]) => b * (1 - Math.abs(c) / w) * Math.sqrt(Math.max(0, 1 - ((u - c) / a) ** 2)))) * Math.min(1, env * 1.6)];
  }).concat(Array.from({ length: 41 }, (_, i): Pt => { const u = w / 2 - (w * i) / 40; return [x + u, y + Math.sqrt(Math.max(0, 1 - ((2 * u) / w) ** 2)) * h * 0.16]; }));
};
/** Hitos de la carretera: el poste blanco con su franja. */
export const hitos = (xs: readonly number[], y: number, blanco: string, franja: string): Layer[] => [
  capa('Hitos', blanco, xs.map((x) => `M${n(x - 0.38)} ${n(y)}v-2.5q0.38 -0.4 0.76 0v2.5Z`).join('')),
  capa('Franja de los hitos', franja, xs.map((x) => `M${n(x - 0.38)} ${n(y - 2)}h0.76v0.5h-0.76Z`).join('')),
];

/* ---------- adornos: lo mismo, listo para ponerse en cualquier sitio ---------- */

/** Rectángulo. */
export const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Línea quebrada de un mismo ancho. */
export const linea = (w: number, ...p: readonly Pt[]): Pt[] => rama(p.map(([x, y]) => [x, y, w] as const));
/** Lleva unos puntos a (x, y), `k` veces más grandes. */
export const puesto = (x: number, y: number, k: number) => (p: readonly Pt[]): Pt[] => p.map(([u, v]) => [x + u * k, y + v * k]);
/** Las lomas del terreno visto desde arriba: manchas anchas y suaves. */
export const lomas = (color: string = lejos, opacity = 0.42): Layer[] => [
  capa('Lomas', color, [suave([[-34, -7], [-20, -9.6], [-8, -6.4], [3, -8.6], [12, -4.4], [34, -8], [34, 3], [15, 1.6], [1, 5], [-13, 1], [-34, 3.4]]), suave([[-34, 10], [-19, 12.4], [-2, 9.4], [15, 13], [34, 10], [34, 22], [-34, 22]])], { opacity }),
];
export const matas: Adorno = (x, y, k) => [capa('Ichu', cerca, [...ichu(x - 1.6 * k, y, 5 * k, 5), ...ichu(x + 2.6 * k, y + 0.3, 3.4 * k, 8, 11)])];
export const manada: Adorno = (x, y, k) => {
  const v = [vicuna(x - 6.2 * k, y - 2.4 * k, 0.46 * k, 1), vicuna(x + 3.6 * k, y, 0.74 * k, -1)];
  return [capa('Vicuñas, patas de atrás', tierra, v.flatMap((e) => e.atras)), capa('Vicuñas', cerca, v.flatMap((e) => e.cuerpo)), capa('Vicuñas, pecho', claro, v.flatMap((e) => e.blanco)), capa('Ichu', cerca, [...ichu(x - 1.6 * k, y + 0.6, 2.8 * k, 4), ...ichu(x + 10 * k, y + 0.4, 3.2 * k, 9)])];
};
/** El pie de un cerro: tapa su base recta con una loma. */
export const pie = (x: number, y: number, w: number, k: number, seed: number): Layer => {
  const r = azar(seed), m = 9;
  return capa('Pie del cerro', lejos, [suave([...Array.from({ length: m }, (_, i): Pt => [x - w / 2 + (w * i) / (m - 1), y - (i % (m - 1) ? 0.3 + r() * 1.3 : 0) * k]), [x + w * 0.3, y + 1.6 * k], [x - w * 0.3, y + 1.7 * k]])]);
};
export const nevado: Adorno = (x, y, k) => [...abra(x, y - 3.8 * k, 0.47 * k, { sola: true }), pie(x, y + 0.4 * k, 26 * k, k, 5)];
export const piedras: Adorno = (x, y, k) => apacheta(x, y, 0.72 * k);
/** Volcán con nieve en hilos; va de x - 20 a x + 15. */
export const volcan: Adorno = (x, y, k) => {
  const p = puesto(x, y, k), falda = curva([-20, 0], [[-13, -2], [-8, -5.4], [-5, -9.6]], [[-3.6, -11.4], [-2.4, -14], [-1.4, -15.6]]);
  return [
    capa('Volcán', cerca, [p([...falda, [-0.2, -16.1], [1.4, -15.5], [2.6, -16], ...curva([3.8, -15.2], [[5, -12.8], [6.2, -10.2], [7.6, -7.8]], [[9.2, -5], [11.2, -2.4], [15, 0]])])]),
    capa('Luz del volcán', lejos, [p([...falda, [-0.2, -16.1], [0.2, -13], [-1, -10.6], [-0.6, -8], [-3, -5.4], [-3.2, -2.6], [-6.6, 0]])], { opacity: 0.75 }),
    capa('Nieve', claro, [p([[-1.6, -15.6], [-0.2, -16.1], [1.4, -15.5], [2.6, -16], [3.8, -15.2], [5.1, -12.5], [4.2, -13], [4.5, -10.4], [3.3, -12.6], [2.9, -9.2], [2, -12.4], [1.3, -8], [0.6, -12.2], [-0.3, -9.6], [-0.6, -12.4], [-2, -9.8], [-1.8, -12.2], [-3.9, -11.6]])]),
    pie(x - 2.5 * k, y, 38 * k, k, 9),
  ];
};
export const cardones: Adorno = (x, y, k) => { const a = cardon(x, y, 9.6 * k); return [capa('Cardón', MONTE, a.planta), capa('Costillas del cardón', VERDE, a.costillas)]; };
export const tolas: Adorno = (x, y, k) => [capa('Tolas', MONTE, follaje(x, y - 1, 3 * k, 2 * k, 17) + follaje(x - 4.4 * k, y - 0.6, 2 * k, 1.3 * k, 19)), capa('Luz en las tolas', VERDE, follaje(x, y - 1, 3 * k, 2 * k, 27, true))];
/** Algarrobo: tronco torcido y copa ancha. */
export const algarrobo = (x: number, y: number, k: number, s: 1 | -1 = 1): Layer[] => {
  const r = (p: readonly (readonly [number, number, number])[]) => rama(p.map(([u, v, w]) => [x + u * k * s, y + v * k, w * k] as const)), cx = x + 0.4 * k * s, cy = y - 12.2 * k;
  return [
    capa('Tronco', tierra, [r([[0.2, 0.4, 3], [0.3, -1.4, 1.9], [1.3, -3.6, 1.7], [0.5, -5.8, 1.5], [-0.6, -7.4, 1.2], [-2.8, -9.4, 0.8], [-4.8, -10.6, 0.4]]), r([[0.9, -4.4, 1.2], [2.8, -6.4, 1.1], [3, -8.4, 0.85], [4.8, -10.6, 0.4]]), r([[2.8, -6.6, 0.8], [5.2, -7.8, 0.65], [7, -9.4, 0.3]]), r([[0, -6.6, 0.9], [0.5, -9, 0.7], [0.2, -11.4, 0.3]]), r([[-1.6, -8.2, 0.6], [-4, -8.2, 0.5], [-6, -9.2, 0.25]])]),
    capa('Copa', VERDE, follaje(cx, cy, 9.2 * k, 3.7 * k, 41)), capa('Sombra de la copa', MONTE, follaje(cx + 1.6 * k, cy + 1.5 * k, 6.8 * k, 1.7 * k, 43)), capa('Luz en la copa', LUZ, follaje(cx, cy - 0.1, 9.2 * k, 3.7 * k, 47, true)),
  ];
};
export const arbol: Adorno = (x, y, k) => algarrobo(x, y, k);
export const pastos: Adorno = (x, y, k) => [capa('Pasto', cerca, [...ichu(x, y, 4.4 * k, 51, 17), ...ichu(x + 5 * k, y, 3 * k, 53)])];
/** `copa`: más clara sobre el monte oscuro. */
export const helecho = (x: number, y: number, k: number, copa = SELVA): Layer[] => [capa('Helecho, tronco', SELVA, [rama([[x, y, 1.1 * k], [x - 0.6 * k, y - 4.4 * k, 0.85 * k], [x, y - 9.4 * k, 0.75 * k]])]), capa('Helecho', copa, corona(x, y - 9.4 * k, 6.2 * k, 13, 1.7 * k))];
export const palmeras: Adorno = (x, y, k) => [
  capa('Palmeras, troncos', SELVA, [rama([[x + 0.8 * k, y, 0.8 * k], [x + 0.2 * k, y - 4.4 * k, 0.6 * k], [x, y - 8.6 * k, 0.5 * k]]), rama([[x - 5 * k, y, 0.7 * k], [x - 5.2 * k, y - 5 * k, 0.5 * k]])]),
  capa('Palmeras', SELVA, [...corona(x, y - 8.6 * k, 4 * k, 12, 1.3 * k), ...corona(x - 5.2 * k, y - 5 * k, 3 * k, 15, k)]),
];
/** Roca cortada a pico: la cara al sol y la de sombra. */
export const risco: Adorno = (x, y, k) => {
  const p = puesto(x, y, k);
  return [
    capa('Riscos', lejos, [p([[-12, 0], [-10.6, -5], [-9, -6], [-7.4, -10.6], [-5, -12.4], [-2.4, -11.6], [-1, -7.8], [1, -5.8], [2.2, -8.4], [4.4, -9.4], [6.6, -8.2], [8, -4], [10, 0]])]),
    capa('Sombra de los riscos', cerca, [p([[-5, -12.4], [-2.4, -11.6], [-1, -7.8], [1, -5.8], [0.6, 0], [-3.4, 0], [-2.2, -3.4], [-4.2, -6], [-3.6, -9.4]]), p([[4.4, -9.4], [6.6, -8.2], [8, -4], [10, 0], [4.6, 0], [5.6, -3], [4, -5.8]]), p([[-9, -6], [-7.4, -10.6], [-7.8, -6.4], [-6.6, -3], [-8, 0], [-9.6, 0], [-8.4, -3]])]),
    pie(x - k, y, 25 * k, k, 13),
  ];
};
/** Parihuana: cuerpo de gota, cuello en S y las patas larguísimas. */
export const parihuana = (x: number, y: number, k: number, s: 1 | -1): { rosa: Pt[][]; negro: Pt[][] } => {
  const e = (p: readonly Pt[]) => p.map(([u, v]): Pt => [x + u * k * s, y + v * k]), r = (p: readonly (readonly [number, number, number])[]) => rama(p.map(([u, v, w]) => [x + u * k * s, y + v * k, w * k] as const));
  return {
    rosa: [e(suave([[-1.7, -5], [-0.7, -6.3], [1.2, -6.4], [3.2, -5.3], [3.9, -4.6], [1.6, -4.2], [-0.5, -4.1]])), r([[-1, -5.2, 0.95], [-2.2, -6, 0.7], [-2.2, -7.2, 0.58], [-1.3, -8.4, 0.52], [-1.2, -9.5, 0.54], [-1.9, -10.1, 0.7], [-2.5, -9.9, 0.5]]), r([[0.3, -4.4, 0.36], [0.1, -2.2, 0.26], [0.2, 0, 0.26]]), r([[1.2, -4.4, 0.34], [1.5, -2.6, 0.24], [0.9, -1.4, 0.2]])],
    negro: [e([[-2.3, -10.2], [-3, -9.7], [-3.1, -8.7], [-2.7, -9], [-2.2, -9.5]]), e([[2.4, -5.6], [4.3, -4.5], [2.6, -4.6]])],
  };
};
export const parihuanas: Adorno = (x, y, k) => {
  const v = [parihuana(x, y, 0.95 * k, 1), parihuana(x + 6 * k, y - 0.7 * k, 0.72 * k, -1)];
  return [capa('Parihuanas', ROSA, v.flatMap((e) => e.rosa)), capa('Parihuanas, pico y ala', tierra, v.flatMap((e) => e.negro))];
};
/** Arco de roca en el mar, con su guano. */
export const arcoDeRoca: Adorno = (x, y, k) => {
  const p = puesto(x, y, k);
  return [
    capa('Arco de roca', cerca, [p([[-4.6, 0], [-4.2, -4], [-3, -6.8], [-0.4, -7.6], [2, -7], [4, -4.6], [4.8, 0], [2, 0], [1.7, -2.8], [0.4, -4.6], [-1.2, -3.6], [-1.7, 0]])]),
    capa('Guano', claro, [p([[-3, -6.8], [-0.4, -7.6], [2, -7], [3, -5.8], [1.8, -6], [1.2, -5.2], [0.2, -6.2], [-1, -5.4], [-1.8, -6]])]),
  ];
};
/** Tubular de las dunas. */
export const tubular: Adorno = (x, y, k) => {
  const p = puesto(x, y, k), rueda = (u: number, r: number) => disco(x + u * k, y - r * k, r * k);
  return [
    capa('Tubular', OXIDO, [p([[-3.6, -1.4], [-3.2, -2.5], [0.6, -2.5], [3.4, -2.1], [4, -1.3], [3, -1], [-3, -1]]), ...([[[-3, -2.4], [-2.2, -4.6], [0.4, -4.6], [1.8, -2.3]], [[-0.9, -2.4], [-0.9, -4.6]], [[-2.2, -4.6], [-0.9, -2.5]]] as Pt[][]).map((l) => linea(0.34 * k, ...p(l)))]),
    capa('Ruedas', tierra, rueda(-2.4, 1.25) + rueda(2.5, 1.05)), capa('Aros', claro, disco(x - 2.4 * k, y - 1.25 * k, 0.45 * k) + disco(x + 2.5 * k, y - 1.05 * k, 0.4 * k)),
  ];
};
/** Torre del mirador de las líneas. */
export const mirador: Adorno = (x, y, k) => {
  const p = puesto(x, y, k), l = (...q: Pt[]) => linea(0.4 * k, ...p(q)), ancho = (v: number) => 2.1 + v * 0.085;
  const pisos = [0, -3, -5.7, -8.2];
  return [
    capa('Mirador', OXIDO, [l([-2.1, 0], [-1.25, -10.6]), l([2.1, 0], [1.25, -10.6]), ...pisos.slice(1).map((v) => l([-ancho(v), v], [ancho(v), v])), ...pisos.slice(0, -1).flatMap((v, i) => [l([-ancho(v), v], [ancho(pisos[i + 1]), pisos[i + 1]]), l([ancho(v), v], [-ancho(pisos[i + 1]), pisos[i + 1]])]), p(caja(-1.9, -8.5, 3.8, 0.5)), p(caja(-1.9, -10, 3.8, 0.32))]),
    capa('Techo del mirador', tierra, [p([[-2.2, -10.9], [-1.9, -11.6], [1.9, -11.6], [2.2, -10.9]])]),
  ];
};
/** Bote de río con su techo de palma. */
export const bote: Adorno = (x, y, k) => {
  const p = puesto(x, y, k);
  return [capa('Estela', claro, [p(suave([[-12, 0.3], [-4, 0.1], [4, 0.5], [9, 0.3], [4, 0.9], [-4, 0.7]]))], { opacity: 0.8 }), capa('Bote', OXIDO, [p([[-7, -1.8], [-5.6, -1.5], [4.6, -1.5], [7.6, -2.3], [6, 0.3], [-6, 0.3]])]), capa('Techo del bote', PAJA, [p([[-4.4, -4.4], [-3.6, -5], [3, -5], [3.8, -4.4]]), p(caja(-3.9, -4.5, 0.3, 3)), p(caja(-0.4, -4.5, 0.3, 3)), p(caja(3, -4.5, 0.3, 3))])];
};
