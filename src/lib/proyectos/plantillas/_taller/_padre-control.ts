import { cada, caja, curva, ov, redonda, type Nodo } from './_b';
// El control de la casa y sus pilas. Las dos piezas comparten la cinta dorada: la pila que falta en uno está en el otro.
const R = (x: number, y: number, w: number, h: number, r: number) => redonda(x - w / 2, y - h / 2, w, h, r);
const tri = (x: number, y: number, s: number, a: 'a' | 'b' | 'd' | 'i') => { const p = { a: [[-s, s * 0.6], [s, s * 0.6], [0, -s * 0.8]], b: [[-s, -s * 0.6], [0, s * 0.8], [s, -s * 0.6]], d: [[-s * 0.6, -s], [-s * 0.6, s], [s * 0.8, 0]], i: [[s * 0.6, -s], [-s * 0.8, 0], [s * 0.6, s]] }[a]; return 'M' + p.map(([u, v]) => `${x + u} ${y + v}`).join('L') + 'Z'; };
/** Control de 78 × 236, centrado. Lo calado va en el mismo trazo. */
export const control = (): string[] => {
  const CUERPO: Nodo[] = [[-30, -118, 1], [0, -120.5], [30, -118, 1], [37.4, -112], [39, -102], [38, -40], [35, 20], [35, 70], [36, 104], [33, 114], [26, 118.6, 1], [0, 120.5], [-26, 118.6, 1], [-33, 114], [-36, 104], [-35, 70], [-35, 20], [-38, -40], [-39, -102], [-37.4, -112]];
  const nums = cada(12, (i) => { const c = i % 3, f = Math.floor(i / 3); return R(-21 + c * 21, -66 + f * 14.6, 14.4, 9, 4); });
  return [curva(CUERPO), ov(-22, -99, 7.6), caja(-23.4, -107.6, 2.8, 8.2) /* se vuelve a llenar: la rayita del encendido */, R(17, -99, 22, 7, 3.4), ...nums,
    // volumen y canal, dos teclas largas con sus flechas
    R(-21, 13, 15, 40, 7), tri(-21, 0.6, 4, 'a'), tri(-21, 25.4, 4, 'b'), R(21, 13, 15, 40, 7), tri(21, 0.6, 4, 'a'), tri(21, 25.4, 4, 'b'), ov(0, 1, 6), ov(0, 25, 6),
    // la cruceta
    ov(0, 60, 24), ov(0, 60, 9.6), ov(0, 60, 6.4), tri(0, 44.4, 4, 'a'), tri(0, 75.6, 4, 'b'), tri(-15.8, 60, 4, 'i'), tri(15.8, 60, 4, 'd')];
};
/** Cinta de embalaje que da la vuelta: canto roto a los dos lados. `y` centro, `g` giro. */
export const cinta = (w: number, h: number, x: number, y: number, g: number, sem = 1): string => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), d = (i: number) => ((i * 7 + sem * 5) % 4) * 1.1;
  const p: [number, number][] = [...cada(6, (i): [number, number] => [w / 2 - (i % 2 ? 3.6 : 0) - d(i), -h / 2 + (i * h) / 5]), ...cada(6, (i): [number, number] => [-w / 2 + (i % 2 ? 3.6 : 0) + d(i + 2), h / 2 - (i * h) / 5])];
  return 'M' + p.map(([u, v]) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`).join('L') + 'Z'; };
/** Pila AA parada, centro en (x, y), 25 × 88 con su teta. `s` = -1 la pone de cabeza. */
export const pila = (x: number, y: number, s: 1 | -1 = 1, k = 1): string[] => { const p = (n: Nodo[]) => curva(n.map(([u, v, e]): Nodo => e ? [x + u * k, y + v * k * s, 1] : [x + u * k, y + v * k * s]));
  return [ p([[-4.6, -44, 1], [-3.8, -45.6], [0, -46], [3.8, -45.6], [4.6, -44, 1], [4.6, -40.4, 1], [10.6, -40, 1], [12.4, -37.8, 1], [12.4, 40, 1], [10.4, 42.4], [0, 43.6], [-10.4, 42.4], [-12.4, 40, 1], [-12.4, -37.8, 1], [-10.6, -40, 1], [-4.6, -40.4, 1]]),
    p([[-12.4, -21.6, 1], [0, -20], [12.4, -21.6, 1], [12.4, -18.4, 1], [0, -16.8], [-12.4, -18.4, 1]]),
    p([[-1.5, -34.6, 1], [1.5, -34.6, 1], [1.5, -30.9, 1], [5.2, -30.9, 1], [5.2, -27.9, 1], [1.5, -27.9, 1], [1.5, -24.2, 1], [-1.5, -24.2, 1], [-1.5, -27.9, 1], [-5.2, -27.9, 1], [-5.2, -30.9, 1], [-1.5, -30.9, 1]]),
    p([[-5.2, 33.4, 1], [5.2, 33.4, 1], [5.2, 36.4, 1], [-5.2, 36.4, 1]]),
    p([[7.2, -12, 1], [9.6, -12, 1], [9.6, 27, 1], [7.2, 27.4, 1]])]; };
