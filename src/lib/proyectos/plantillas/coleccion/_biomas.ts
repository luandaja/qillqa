// Los paisajes de la carretera: follaje, pastos, dunas, roca y nubes, dibujados a partir de fotos de cada región. Todo sale
// de semillas fijas: el mismo imán se dibuja siempre igual. En los lados el terreno llega a y = -1, como en los demás tramos.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { curva } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';

const BOX: [number, number] = [64, 66];
/** Colores propios de un bioma: no cambian con el tono de la pieza. */
export const VERDE = '#5d8f4c', MONTE = '#35663f', SELVA = '#1f4a33', AGUA = '#62a9ae', OXIDO = '#d4582e';
/** Los que se quedan como son al cambiar de tono: lo verde es verde y el agua, agua. */
export const PROPIOS: readonly string[] = [VERDE, MONTE, SELVA, AGUA, OXIDO, '#8fb365'];
export const capa = (name: string, fill: string, d: string | readonly (readonly Pt[])[], o: Partial<ShapeLayer> = {}): Layer =>
  drawing(typeof d === 'string' ? d : d.map(poly).join(''), BOX, { name, fill, ...o });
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
