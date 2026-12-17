// Timpu o puchero cusqueño, el de Carnaval: lo sancochado se sirve seco en fuente, sobre hojas enteras de col, con carne de res
// y de cordero, papa, camote, yuca, durazno y pera enteros, chuño negro y moraya; el caldo va aparte, en su taza.
import type { Layer } from '../../../botones/model';
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import { escala, fuente, type Plato } from './_plato';
import { en, hojaEn, pt, pz, trazoEn, type Lugar } from './_cuy-al-horno';

/** Taza de loza con el caldo y su cebolla china. */
const taza = (x: number, y: number, rr: number, r: () => number): Layer[] => [
  pon('Taza, sombra', '#8c6a4c', ov(x + 0.5, y + 0.8, rr)),
  pon('Taza', '#f6f1e6', ov(x, y, rr)),
  pon('Taza, filete', '#2f5d9e', ov(x, y, rr - 0.6) + ov(x, y, rr - 1), { holes: true }),
  pz('Caldo de la taza', '#e2a84a', '#9a6a1a', ov(x, y, rr - 1.6)),
  pon('Caldo, ojos de grasa', '#f0c872', cada(6, (i) => ov(x + Math.cos(i * 1.1) * (rr - 3) * r(), y + Math.sin(i * 1.1) * (rr - 3) * r(), 0.45))),
  pon('Caldo, cebolla china', '#4f8a2e', cada(8, (i) => ov(x + Math.cos(i * 0.8 + 0.4) * (rr - 2.8) * r(), y + Math.sin(i * 0.8 + 0.4) * (rr - 2.8) * r(), 0.42, 0.36))),
];

export const PLATO: Plato = {
  tambien: ['Carnaval', 'Compadres y comadres'],
  id: 'timpu', nombre: 'Timpu', region: 'Cusco', de: 'Carnaval, Cusco',
  etiquetas: 'timpu, puchero, carnaval, cusco, col, durazno, pera, camote, yuca, chuño, moraya, caldo, comida',
  dibujo: () => {
    const r = azar(61), FX = -2.6, FY = 2.6;
    // hojas enteras de col, cocidas: anchas, de canto ondulado y nervio blanco
    const col = (l: Lugar) => en(cada(18, (j): Nodo => { const a = (j / 18) * 6.283, q = (j % 2 ? 0.93 : 1) * r(0.96, 1.03); return [Math.cos(a) * 9 * q, Math.sin(a) * 6.6 * q]; }), l);
    const HOJAS: Lugar[] = [[FX - 7.4, FY - 3, 1, -20], [FX + 6.6, FY - 4.4, 1, 25], [FX - 2, FY + 5.4, 1, 5], [FX + 9, FY + 4.4, 0.85, -30]];
    const P = (u: number, v: number, k = 1, g = 0): Lugar => [FX + u, FY + v, k, g];
    const carne = (l: Lugar) => en([[-3.6, -1.8], [-0.6, -2.8], [3.4, -2], [4, 0.6], [2, 2.6], [-2.6, 2.4], [-4.2, 0.4]], l);
    return [
      ...escala(fuente(21.2, 16.4), 1, FX, FY),
      pz('Col', '#93c25e', '#4a7426', HOJAS.map(col)),
      pon('Col, nervios', '#d4eaa6', HOJAS.flatMap((l) => [trazoEn([[-7.6, 0, 0.9], [0, 0, 0.6], [6, 0, 0.25]], l), ...[-4, -0.6, 2.8].flatMap((u) => [1, -1].map((s) => hojaEn([u, 0], [u + 2.6, s * 4], 0.14, l)))])),
      // carnes: res y cordero
      pz('Carne de res', '#8a4a2c', '#4a2212', [carne(P(-8.6, -3.2, 1.15, -10)), carne(P(4.6, -7.2, 1, 30))]),
      pon('Carne de res, fibra', '#a8623c', [P(-8.6, -3.2, 1.15, -10), P(4.6, -7.2, 1, 30)].flatMap((l) => [hojaEn([-2.8, -0.8], [2.8, -1], 0.3, l, -0.2), hojaEn([-2.4, 0.8], [2.6, 0.6], 0.25, l)])),
      pz('Cordero', '#c08a64', '#6a3e22', carne(P(-1.6, -8.4, 0.95, -40))),
      pon('Cordero, gordo', '#f1dfc2', hojaEn([-2.8, -1.6], [2.8, -1.6], 0.6, P(-1.6, -8.4, 0.95, -40), -0.4)),
      // yuca: el trozo blanco con su hebra
      pz('Yuca', '#f3ecd6', '#a8986a', en([[-4.4, -2.2], [-1, -2.6], [3, -2.4], [4.6, -1.8, 1], [4.8, 1.8, 1], [1, 2.6], [-3, 2.4], [-4.6, 1.8, 1], [-4.6, -1.6, 1]], P(-10.4, 4.6, 0.95, 30))),
      pon('Yuca, hebra', '#d8caa0', [hojaEn([-3.8, 0], [4, 0], 0.2, P(-10.4, 4.6, 0.95, 30)), hojaEn([-2, 1.6], [3.4, 1.4], 0.5, P(-10.4, 4.6, 0.95, 30), 0.2)]),
      // camote: trozo naranja con la cáscara morada
      pz('Camote, cáscara', '#8a3550', '#4e1a2c', en([[-3.6, -2.2], [3.6, -2.4], [4.4, 0], [3.4, 2.4], [-3.4, 2.4], [-4.4, 0]], P(-4, 9.2, 1, -8))),
      pz('Camote', '#ec8a34', '#9a4a12', en([[-3, -1.6], [3, -1.8], [3.6, 0], [2.8, 1.8], [-2.8, 1.8], [-3.6, 0]], P(-4, 9.2, 1, -8))),
      // papas peladas enteras
      pz('Papas', '#ecd486', '#a68a3a', [P(3.6, 8, 1, 20), P(-3.4, 2.2, 0.95, -30)].map((l) => en(cada(9, (j): Nodo => { const a = (j / 9) * 6.283; return [Math.cos(a) * 3.1 * (j % 3 ? 1 : 0.94), Math.sin(a) * 2.4]; }), l))),
      pon('Papas, ojos', '#b99a48', [P(3.6, 8, 1, 20), P(-3.4, 2.2, 0.95, -30)].flatMap((l) => [ov(...pt(-1, -0.6, l), 0.28), ov(...pt(1.2, 0.4, l), 0.24)])),
      // chuño negro y moraya
      pz('Chuño', '#4a3a3c', '#231a1c', [P(2.4, 1.8, 1, 10), P(-12.6, -2.2, 0.9, 60)].map((l) => en([[-1.6, -0.8], [0, -1.4], [1.6, -0.6], [1.4, 1], [-0.2, 1.4], [-1.6, 0.8]], l))),
      pz('Moraya', '#ece6da', '#a39a88', [P(-7.4, -10.2, 1, -10), P(13.4, 3.4, 0.9, 40)].map((l) => en([[-1.6, -0.8], [0, -1.4], [1.6, -0.6], [1.4, 1], [-0.2, 1.4], [-1.6, 0.8]], l))),
      // durazno entero, sancochado
      pz('Durazno', '#f0a82c', '#9a5a0e', en(cada(10, (j): Nodo => { const a = (j / 10) * 6.283; return [Math.cos(a) * 3.4, Math.sin(a) * 3.2]; }), P(10.4, -1.6))),
      pon('Durazno, chapa', '#d8602a', hojaEn([0.6, -2.6], [2.6, 1.4], 1, P(10.4, -1.6), -0.4)),
      pon('Durazno, surco', '#9a5a0e', hojaEn([-1.8, -2.4], [-1.4, 2.6], 0.2, P(10.4, -1.6), 0.6)),
      // pera entera, con su cabito
      pz('Pera', '#cfc85a', '#7a7420', en([[-4.6, 0], [-3.6, -2.6], [-0.6, -3.2], [1.6, -1.8], [3.4, -1.2], [4.6, 0], [3.4, 1.2], [1.6, 1.8], [-0.6, 3.2], [-3.6, 2.6]], P(10.6, 8, 1, -30))),
      pon('Pera, sombra', '#aaa23c', hojaEn([-3.4, 1.8], [2.6, 1], 0.6, P(10.6, 8, 1, -30), 0.4)),
      pz('Pera, cabito', '#6a4a22', '#3a2610', trazoEn([[4.4, 0, 0.6], [6, -0.4, 0.4]], P(10.6, 8, 1, -30))),
      ...taza(12.4, -12.2, 6.4, () => r(0.3, 1)),
    ];
  },
};
