// El ceviche para cortar en vinil: el plato hondo visto de arriba es un aro blanco con su filete calado, y el pozo queda abierto,
// así el azul del vaso hace de leche de tigre. Adentro, en blanco, los cubos de pescado con su canto calado, el choclo en granos y
// la tajada de camote; encima, en rosado, la cebolla en pluma y el ají limo.
import { cada, curva, ov, pincelada, pon, type Nodo } from '../_taller/_b';
import { losa, mazorca, tomatodoPlato } from './_plato';
import { PLATO } from './_ceviche';

const W = '#f8f8f6', ROSA = '#ef8fb1', Y = 3, M = Y - 2.2; // M: el montón, un poco más arriba que el centro del plato
/** Cubo de pescado: la losa y, calado, el canto de abajo y de la derecha, que es lo que le da cuerpo. */
const cubo = (x: number, y: number, s: number, g: number) => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), si = Math.sin(a), at = (u: number, v: number) => [x + u * c - v * si, y + u * si + v * c] as const, h = s / 2 - 1.25;
  return losa(x, y, s, s * 0.94, g, 5, 22) + pincelada([[...at(-h + 0.4, h), 0.5], [...at(h - 0.6, h), 0.9], [...at(h, h - 0.6), 0.9], [...at(h, -h + 0.4), 0.5]]);
};
/** Pluma de cebolla: una media luna fina, más gruesa al medio. */
const pluma = (x: number, y: number, L: number, g: number, comba: number) => {
  const a = (g * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  return pincelada(cada(7, (i) => { const t = i / 6 - 0.5, b = comba * (1 - 4 * t * t); return [x + ux * L * t + nx * b, y + uy * L * t + ny * b, 0.35 + 1.25 * Math.sin(Math.PI * (t + 0.5))] as const; }));
};
// el montón de pescado: en filas corridas, como cae del bol, más alto al medio; abajo quedan el choclo y el camote
const CUBOS: [number, number, number, number][] = [
  [-6.6, -15.4, 6, 14], [1, -16.4, 6.2, -10], [8.4, -13.6, 5.8, 22],
  [-13.2, -8.2, 6.2, -16], [-5.6, -8.2, 6.8, 6], [2.2, -9, 6.8, -4], [9.8, -6.8, 6.6, 16], [16.2, -3.2, 5.4, -22],
  [-14.6, -0.4, 6, 24], [-7.2, -0.8, 7, -12], [0.6, -1.6, 7.2, 10], [8.6, 0.6, 6.8, -18],
  [-9.4, 7, 6.4, 8], [-1.8, 6.4, 6.8, -20], [5.8, 8.2, 6.2, 14],
];
/** Las plumas de cebolla, en el montón y encima del pescado. */
const PLUMAS: [number, number, number, number, number][] = [
  [-6, -12, 10, -28, 1.8], [4.6, -12.4, 9.6, 18, -1.6], [-1.6, -5.4, 11.4, 34, -2], [-10.8, -3.4, 9.4, 64, 1.6], [6.6, -4.4, 10.4, -52, 1.8],
  [12.4, -1.4, 8.4, 76, -1.4], [-4.4, 3.6, 10.6, -16, -1.8], [3.6, 3, 9.2, 58, 1.6], [-12.4, 5.2, 8, -40, 1.4], [0.6, 9.6, 8.6, 12, 1.5],
];
/** La tajada de camote, con la cáscara calada a un mm del borde. */
const CAMOTE: Nodo[] = [[5.6, 15.4 + Y], [6.8, 11.2 + Y], [11.2, 9.2 + Y], [16.6, 9.8 + Y], [19.8, 13.2 + Y], [18.8, 17.6 + Y], [13.6, 19.8 + Y], [8.4, 19.2 + Y]];
const achica = (f: Nodo[], kx: number, ky: number) => f.map(([x, y]): Nodo => [12.7 + (x - 12.7) * kx, 14.4 + Y + (y - 14.4 - Y) * ky]);
const AJI: [number, number][] = [[-9.4, -12.2], [11.8, -10.8], [-0.6, -12], [-15.6, -4.8], [1.2, 1.4], [9.6, 4.8], [-6, 10.6], [-2.6, -1]];

export default tomatodoPlato(PLATO, {
  order: 38, base: '#3d5a80', tinta: W, frase: 'Hoy toca cevichito', firma: 'Piero',
  dibujo: () => [
    pon('Plato hondo', W, [ov(0, Y, 31.5), ov(0, Y, 29.5), ov(0, Y, 28.5), ov(0, Y, 25)], { holes: true }),
    pon('Pescado', W, CUBOS.map(([x, y, s, g]) => cubo(x, y + M, s, g)), { holes: true }),
    // el choclo de la cevichería: la rueda de mazorca vista de costado; las hileras de granos se angostan hacia los bordes
    pon('Choclo', W, mazorca(-9.6, 13.6 + Y, -22, 7.4, 5.8)),
    pon('Camote', W, [CAMOTE, achica(CAMOTE, 0.84, 0.77), achica(CAMOTE, 0.71, 0.58)].map((f) => curva(f)), { holes: true }),
    pon('Cebolla roja', ROSA, PLUMAS.map(([x, y, L, g, c]) => pluma(x, y + M, L, g, c))),
    pon('Ají limo', ROSA, AJI.map(([x, y]) => ov(x, y + M, 1.25) + ov(x, y + M, 0.45)).join(''), { holes: true }),
  ],
});
