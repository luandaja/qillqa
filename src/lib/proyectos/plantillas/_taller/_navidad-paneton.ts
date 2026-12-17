// Tajada de panetón vista por el corte: a la izquierda el centro, a la derecha la corteza que rebalsa el molde de papel.
import { azar, curva, hoja, lleva, ov, pincelada, pon, type Layer, type Nodo } from './_b';
export const CORTE: Nodo[] = [[-9.4, 15, 1], [-9.8, 4], [-9.6, -12.4, 1], [-3, -13.4], [4, -12], [9.4, -8], [11.2, -3.4], [10, -0.4], [8.2, 1, 1], [8, 15, 1]];
export const CASCO: Nodo[] = [[-9.6, -12.4, 1], [-5, -15.6], [3, -15.8], [10.4, -12.4], [15, -6.6], [15.4, -2.4], [13, 0.4, 1], [12.6, 12.6, 1], [8, 15, 1], [8.2, 1, 1], [10, -0.4], [11.2, -3.4], [9.4, -8], [4, -12], [-3, -13.4]];
const r = azar(19), OJOS = Array.from({ length: 46 }, () => [r(-8.6, 7), r(-11, 13.6), r(0.35, 1), r(-30, 30)]).filter(([x, y]) => Math.hypot(x, y + 5) > 0 && y > -11 + Math.max(0, x) * 0.5);
const FRUTA: [number, number, number, 'p' | 'r' | 'v'][] = [[-5.6, -8.4, 20, 'p'], [1.4, -8.6, -30, 'r'], [6.2, -4.2, 40, 'p'], [-2.4, -3, 10, 'v'], [-7, 1.6, -20, 'r'], [2.6, 1, 70, 'p'], [5.4, 6.4, 10, 'v'], [-3.4, 6.8, 30, 'p'], [1, 11, -15, 'r'], [-7.2, 11.4, 50, 'p']];
export const tajada = (x: number, y: number, k: number, g: number): Layer[] => {
  const q = (p: readonly Nodo[]) => curva(lleva(p, x, y, k, g)), en = (u: number, v: number) => lleva([[u, v]], x, y, k, g)[0], lejos = (u: number, v: number) => FRUTA.every(([a, b]) => Math.hypot(a - u, b - v) > 2.6);
  const pasa = (u: number, v: number, w: number) => q(lleva([[-1.9, 0], [-1.2, -1.2], [0.4, -1.3], [1.8, -0.6], [1.9, 0.5], [0.8, 1.3], [-1, 1.1]], u, v, 1, w)), dado = (u: number, v: number, w: number) => q(lleva([[-1.5, -1.1, 1], [1.4, -1.4, 1], [1.7, 1, 1], [-1.2, 1.4, 1]], u, v, 1, w));
  return [
    pon('Panetón, corteza', '#7a3b14', q(CASCO)), pon('Panetón, brillo', '#b9651f', q([[-7.6, -13.6], [-3, -15], [3, -15], [9.4, -12], [13, -7.4], [10.6, -9.8], [4.6, -13.2], [-1, -14.2]])),
    pon('Panetón, papel', '#e8d3a6', q([[8.2, 1.6, 1], [13, 1, 1], [12.6, 12.6, 1], [8, 15, 1]])), pon('Panetón, pliegues del papel', '#c9a86c', [9.4, 10.8, 12].map((u, i) => q([[u, 1.4, 1], [u + 0.45, 1.3, 1], [u + 0.35, 13.8 - i * 0.7, 1], [u - 0.1, 14 - i * 0.7, 1]]))),
    pon('Panetón, miga', '#f6c64e', q(CORTE)), pon('Panetón, filo tostado', '#c9792a', curva(lleva([[-9.6, -12.4, 1], [-3, -13.4], [4, -12], [9.4, -8], [11.2, -3.4], [10, -0.4], [8.2, 1, 1], [9.3, -1], [10.2, -3.4], [8.6, -7.2], [3.6, -10.8], [-3, -12.2], [-9.6, -11.4, 1]], x, y, k, g))),
    pon('Panetón, aire', '#dc9d2c', OJOS.filter(([a, b]) => lejos(a, b)).map(([a, b, c, w]) => q(lleva([[-0.6, 0], [-0.3, -1], [0.4, -0.9], [0.6, 0.2], [0.2, 1], [-0.4, 0.8]], a, b, c, w)))),
    pon('Pasas', '#45192b', FRUTA.filter((f) => f[3] === 'p').map(([a, b, w]) => pasa(a, b, w))), pon('Fruta roja', '#d3232b', FRUTA.filter((f) => f[3] === 'r').map(([a, b, w]) => dado(a, b, w))), pon('Fruta verde', '#4d9a3c', FRUTA.filter((f) => f[3] === 'v').map(([a, b, w]) => dado(a, b, w))),
  ];
};
