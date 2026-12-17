// Chiriuchu, el plato frío del Corpus Christi: todo servido junto y encimado en el plato, el cuy dorado al centro y alrededor
// la gallina, el chorizo, la cecina (charqui), el queso fresco, la cancha, la torreja de maíz con sus hierbas, el cochayuyo,
// la huevera frita y el rocoto entero. Visto desde arriba, en plato de loza.
import type { Layer } from '../../../botones/model';
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import { loza, type Plato } from './_plato';
import { cuy, en, hojaEn, luna, pt, pz, trazoEn, type Lugar, vajilla } from './_cuy-al-horno';

const K = (l: Lugar) => l[2] ?? 1;

/** Rocoto entero: el fruto lobulado, rojo, con su corona verde y el cabito. */
export const rocoto = (nombre: string, l: Lugar): Layer[] => [
  pz(nombre, '#cf2a24', '#7c1410', en(cada(12, (j): Nodo => { const a = (j / 12) * 6.283, q = j % 3 ? 1 : 0.9; return [Math.cos(a) * 4.4 * q, Math.sin(a) * 4 * q]; }), l)),
  pon(`${nombre}, sombra`, '#a01c16', hojaEn([-3, 2.4], [3.4, 2], 1, l, 0.6)),
  pon(`${nombre}, luz`, '#e8564a', hojaEn([-2.8, -1.2], [-0.6, -2.8], 0.7, l, -0.3)),
  pz(`${nombre}, corona`, '#4c7a2c', '#2b4a17', en([[0, -1.9], [1.3, -2.6], [2.2, -1.2], [1.2, 0.2], [-0.2, 0.9], [-1.4, 0], [-1.8, -1.6]], l)),
  pz(`${nombre}, cabito`, '#5d8a34', '#2b4a17', trazoEn([[0.2, -0.6, 0.9], [0.8, -2.6, 0.7], [1.8, -4, 0.5]], l)),
];

/** Cancha: granos de maíz tostado amontonados en el círculo de radio `rr`. */
export const cancha = (nombre: string, [x, y, rr]: readonly [number, number, number], k = 1, semilla = 11, cuantos = 16): Layer[] => {
  const r = azar(semilla), granos: [number, number, number][] = [];
  for (let i = 0; i < 600 && granos.length < cuantos; i++) { const a = r(0, 6.283), d = Math.sqrt(r(0, 1)) * rr, u = x + Math.cos(a) * d, v = y + Math.sin(a) * d; if (granos.some(([p, q]) => Math.hypot(p - u, q - v) < 1.9 * k)) continue; granos.push([u, v, r(0, 6.283)]); }
  const grano = ([u, v, g]: [number, number, number]) => en([[0, -1.2], [0.95, -0.5], [1.1, 0.6], [0.4, 1.35], [-0.4, 1.35], [-1.1, 0.6], [-0.95, -0.5]], [u, v, k, (g * 180) / Math.PI]);
  return [
    pz(nombre, '#e6a82e', '#8a5a10', granos.filter((_, i) => i % 2).map(grano)),
    pz(`${nombre}, la más clara`, '#f4cf5e', '#8a5a10', granos.filter((_, i) => i % 2 === 0).map(grano)),
    pon(`${nombre}, puntas tostadas`, '#9c5c18', granos.map(([u, v, g]) => ov(...pt(0, 1, [u, v, k, (g * 180) / Math.PI]), 0.42 * k, 0.32 * k))),
  ];
};

/** Queso fresco: la tajada recostada, con su canto. */
export const queso = (nombre: string, l: Lugar): Layer[] => [
  pz(`${nombre}, canto`, '#e2cf9c', '#a8915a', en([[-4.6, 2.2, 1], [4.6, 2.2, 1], [4.6, 3.4, 1], [-4.6, 3.4, 1]], l)),
  pz(nombre, '#fbf4de', '#a8915a', en([[-4.6, -3.2], [-4.4, -3.5], [4.4, -3.5], [4.6, -3.2], [4.6, 2], [4.4, 2.3], [-4.4, 2.3], [-4.6, 2]], l)),
  pon(`${nombre}, poros`, '#e9dcb4', [ov(...pt(-2, -1.4, l), 0.5 * K(l), 0.34 * K(l)), ov(...pt(1.8, -0.4, l), 0.42 * K(l), 0.3 * K(l)), ov(...pt(-0.4, 0.9, l), 0.36 * K(l)), ov(...pt(2.6, -2.4, l), 0.3 * K(l))]),
];

export const PLATO: Plato = {
  tambien: ['Corpus Christi'],
  id: 'chiriuchu', nombre: 'Chiriuchu', region: 'Cusco', de: 'Cusco',
  etiquetas: 'chiriuchu, corpus christi, cusco, cuy, gallina, charqui, cecina, cochayuyo, huevera, torreja, cancha, rocoto, comida, plato frío',
  dibujo: () => {
    const r = azar(17);
    // cochayuyo: el alga seca, arrugada, en rulos
    const alga = (cx: number, cy: number, R0: number, f: number) => en(cada(30, (i): Nodo => { const a = (i / 30) * 6.283, q = R0 * (i % 2 ? 0.86 : 1.04) * (1 + Math.sin(a * 3 + f) * 0.1); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q * 0.86]; }), [0, 0]);
    const rulos = (cx: number, cy: number, R0: number) => cada(7, (i) => { const a = i * 0.9 + 0.3, u = R0 * (0.35 + (i % 3) * 0.18); return hojaEn([cx + Math.cos(a) * u, cy + Math.sin(a) * u * 0.86], [cx + Math.cos(a + 0.7) * u, cy + Math.sin(a + 0.7) * u * 0.86], 0.3, [0, 0], 0.4); });
    // torreja: la tortilla de maíz frita, con hierbas y cebolla china
    const T: Lugar = [-1.4, -14.4, 1, -6];
    const torreja = en(cada(11, (j): Nodo => { const a = (j / 11) * 6.283, q = r(0.92, 1.05); return [Math.cos(a) * 6 * q, Math.sin(a) * 4.4 * q]; }), T);
    // la presa de gallina sancochada, con su piel
    const G: Lugar = [10.6, -11.6, 1, 34];
    // charqui: dos lonjas de cecina, fibrosas
    const lonja = (l: Lugar) => en([[-5.2, -1.2], [-2, -1.9], [2.4, -1.6], [5.4, -1.9], [5.8, -0.4], [4.6, 1.2], [0.6, 1.7], [-3.4, 1.5], [-5.6, 1.4]], l);
    const C1: Lugar = [16.6, -1.6, 1, 78], C2: Lugar = [13, 1.4, 0.95, 96];
    // huevera frita: el saco de huevas, en dos lóbulos
    const H: Lugar = [-3.6, 15, 1, -8];
    // chorizo en dos tramos
    const CH1: Lugar = [-13.2, -9.4, 1, -50], CH2: Lugar = [-16.6, 1.2, 1, -95];
    const tramo = (l: Lugar) => trazoEn([[-3.6, 0.4, 2.8], [-1.4, -0.4, 3.4], [1.4, -0.4, 3.4], [3.6, 0.4, 2.8]], l);
    return [
      ...vajilla(loza(24, '#2c6a4a')),
      pon('Montón, sombra', '#d7cdb9', ov(0.8, 1.2, 19.4, 19)),
      pz('Cochayuyo', '#3b3d1f', '#1c1d0c', [alga(-12.4, 6, 6.4, 1), alga(9.6, 9.4, 4.6, 2.4)]),
      pon('Cochayuyo, rulos', '#7b7a3e', [...rulos(-12.4, 6, 6.4), ...rulos(9.6, 9.4, 4.6)]),
      pz('Torreja', '#dfa43a', '#8a5a14', torreja),
      pon('Torreja, tostado', '#b06f22', cada(7, (i) => ov(...pt(r(-4.4, 4.4), r(-2.8, 2.8), T), r(0.5, 0.8), r(0.35, 0.5)))),
      pon('Torreja, hierbas', '#3f7a33', cada(9, (i) => { const u = r(-4.2, 4.2), v = r(-2.6, 2.6), g = r(0, 3.14); return hojaEn([u - Math.cos(g) * 0.8, v - Math.sin(g) * 0.8], [u + Math.cos(g) * 0.8, v + Math.sin(g) * 0.8], 0.42, T); })),
      pz('Gallina', '#eecb88', '#9c7432', en([[-5.2, -0.6], [-3.8, -3.6], [0, -4.6], [3.8, -3.6], [5.6, -0.8], [5, 2], [2.4, 3.9], [-1.6, 3.9], [-4.4, 2.2]], G)),
      pon('Gallina, lado dorado', '#d9a85c', luna(G[0], G[1] + 0.2, 4.6, 4, 1.3, 10 + G[3]!, 150 + G[3]!)),
      pon('Gallina, piel', '#f8e2b4', hojaEn([-3.6, -1.8], [2.6, -3], 0.8, G, -0.3)),
      pon('Gallina, poros', '#c99a52', cada(8, () => ov(...pt(r(-3.6, 3.6), r(-1.6, 2.4), G), 0.2))),
      pz('Charqui', '#7a2e1c', '#43150a', [lonja(C1), lonja(C2)]),
      pon('Charqui, fibra', '#a24b2c', [C1, C2].flatMap((l) => [-0.8, 0.5].map((v, i) => hojaEn([-4.4, v], [4.6, v - 0.2 + i * 0.3], 0.22, l)))),
      ...queso('Queso', [14.2, 9.6, 0.92, -24]),
      ...rocoto('Rocoto', [6, 16, 0.95, 18]),
      pz('Huevera', '#cf7a2a', '#6e3a0e', [en([[-4.6, 0], [-3.6, -2.4], [-0.6, -2.8], [0.6, -1], [-0.6, 1.6], [-3.4, 2.2]], H), en([[0.2, -0.4], [1.6, -2.4], [4.6, -2], [5.4, 0.4], [3.6, 2.2], [0.8, 1.8]], H)]),
      pon('Huevera, dorado', '#a3561a', [hojaEn([-3.8, 1.2], [-0.8, 1.2], 0.5, H, 0.3), hojaEn([1.2, 1.2], [4.4, 1], 0.5, H, 0.3)]),
      pon('Huevera, huevas', '#eda15a', cada(9, () => ov(...pt(r(-3.6, 4.2), r(-1.8, -0.2), H), r(0.22, 0.34)))),
      ...cancha('Cancha', [-9.6, 13.4, 4.4], 1, 11, 13),
      pz('Chorizo', '#a5321c', '#5e170b', [tramo(CH1), tramo(CH2)]),
      pon('Chorizo, amarre', '#5e170b', [CH1, CH2].flatMap((l) => [hojaEn([-4.2, -0.6], [-3.8, 1.4], 0.25, l), hojaEn([4.2, -0.6], [3.8, 1.4], 0.25, l)])),
      pon('Chorizo, grasa', '#e48a6a', [CH1, CH2].flatMap((l) => [ov(...pt(-1.6, -0.6, l), 0.36), ov(...pt(0.6, 0.4, l), 0.3), ov(...pt(2, -0.8, l), 0.32)])),
      ...cuy('Cuy', [0, -0.6, 0.7, -24], 9),
    ];
  },
};
