// El timpu para cortar en vinil, a dos tintas: la fuente de Carnaval vista de arriba. Abajo, la cama de hojas de col en verde,
// cada hoja con su nervio calado y un mm de aire entre hoja y hoja; encima, en blanco, lo sancochado: carne de res y de cordero,
// yuca, camote, papas, el durazno y la pera enteros, y la moraya. El chuño negro es calado en la col (sale del color del vaso).
// Arriba a la derecha, la taza de caldo con su filete calado y la cebolla china en verde.
import { cada, curva, hoja, ov, pincelada, poly, pon, type Nodo, type Pt } from '../_taller/_b';
import { en, trazoEn, type Lugar } from './_cuy-al-horno';
import { tomatodoPlato } from './_plato';
import { PLATO } from './_timpu';

const W = '#f8f8f6', V = '#1f8a4c', CX = -1.4, CY = 4.6;
/** La cama de col: hojas enteras, cocidas, que se abren desde el medio; el canto ondulado, cada hoja su lóbulo y su largo. */
const LOBULOS = [[-150, 27.6], [-112, 26], [-72, 28.4], [-32, 26.6], [6, 28.2], [44, 26.4], [82, 28.6], [120, 26.8], [160, 28]] as const;
const rad = (g: number) => (g * Math.PI) / 180, polar = (g: number, r: number): Pt => [CX + Math.cos(rad(g)) * r, CY + Math.sin(rad(g)) * r];
const CAMA = cada(LOBULOS.length * 10, (i): Pt => {
  const k = Math.floor(i / 10), t = (i % 10) / 10, [g0, r0] = LOBULOS[k], [g1] = LOBULOS[(k + 1) % LOBULOS.length], ancho = ((g1 - g0 + 360) % 360);
  // cada lóbulo se hincha al medio y se mete en la juntura con la hoja de al lado; el canto lleva su ondita
  return polar(g0 + ancho * t, r0 * (0.9 + 0.1 * Math.sin(Math.PI * t)) + 0.6 * Math.sin(t * Math.PI * 6));
});
/** Lo calado de cada hoja: el nervio del medio, que se curva, dos de costado que no lo tocan y la juntura con la de al lado. */
const nervios = (g0: number, r0: number, i: number): string[] => {
  const s = i % 2 ? 1 : -1, c = g0 + 20, p = (g: number, r: number, w: number) => [...polar(g, r), w] as const;
  return [
    pincelada([p(c - s * 6, r0 * 0.34, 0.4), p(c - s * 2, r0 * 0.52, 1.1), p(c + s * 1, r0 * 0.7, 0.95), p(c + s * 2, r0 * 0.84, 0.3)]),
    hoja(polar(c - 5, r0 * 0.6), polar(c - 12, r0 * 0.8), 0.85, 0.4), hoja(polar(c + 5, r0 * 0.62), polar(c + 12, r0 * 0.8), 0.85, -0.4),
    hoja(polar(g0 - 4, r0 * 0.6), polar(g0 + 1, r0 * 0.9), 1, 0.5, 0.7),
  ];
};
/** Trozo de carne sancochada: la forma, de canto gastado, y la fibra calada en tres hebras. */
const carne = (l: Lugar) => en([[-5, -1.6], [-2.6, -3.2], [1.4, -3.4], [4.6, -2.4], [5.6, 0.4], [4, 3], [0, 3.4], [-3.6, 2.8], [-5.4, 1]], l)
  + [-1.5, 0.2, 1.8].map((v, i) => trazoEn([[-3.4 + i * 0.4, v, 0.3], [-0.6 + i * 0.4, v - 0.3, 0.62], [2.6 + i * 0.2, v - 0.1, 0.3]], l)).join('');
/** El camote entero: el huso de puntas finas y, calada, la luz a lo largo. */
const CAMOTE: Lugar = [-9.4, 20.6, 1.2, -12];
const papa = (l: Lugar) => en(cada(9, (j): Nodo => { const a = (j / 9) * Math.PI * 2; return [Math.cos(a) * 3.2 * (j % 3 ? 1 : 0.93), Math.sin(a) * 2.5]; }), l);
const pedazo: Nodo[] = [[-1.8, -0.9], [0, -1.6], [1.8, -0.7], [1.6, 1.1], [-0.2, 1.6], [-1.8, 0.9]];
const taza = { x: 13, y: -9.8, r: 8.4 };

export default tomatodoPlato(PLATO, {
  order: 83, base: '#2a2c30', tinta: W, frase: 'Para los compadres', firma: 'Carnaval cusqueño',
  dibujo: () => [
    pon('Fuente', W, [ov(CX, CY, 34, 33.4), ov(CX, CY, 32.4, 31.8), ov(CX, CY, 31.4, 30.8), ov(CX, CY, 30.4, 29.8)], { holes: true }),
    // las hojas de col y, calados en ellas, los nervios y el chuño negro
    pon('Col', V, [poly(CAMA), ...LOBULOS.flatMap(([g, r], i) => nervios(g, r, i)),
      en(pedazo, [-21.6, -8.4, 1.25, 60]), en(pedazo, [-19.2, 19.4, 1.2, 10]), en(pedazo, [22.4, 16.6, 1.2, -20])], { holes: true }),
    pon('Carnes', W, [carne([-11, -11.6, 1.3, -14]), carne([-0.4, -19.6, 1.1, 8])], { holes: true }),
    // la yuca: el trozo largo, con la hebra del medio calada
    pon('Yuca', W, [en([[-6.4, -1.4], [-3, -2.8], [2, -2.9], [6, -2], [6.8, 0.2], [5.6, 2.4], [1, 2.9], [-3.6, 2.6], [-6.6, 1.2]], [-18.6, 5.4, 1.15, 74]),
      trazoEn([[-4.6, 0.3, 0.3], [-1, 0, 0.72], [3.6, -0.2, 0.62], [5.2, 0, 0.3]], [-18.6, 5.4, 1.15, 74])], { holes: true }),
    // el camote, con la cáscara separada por un aro calado
    pon('Camote', W, [en([[-7, 0.4, 1], [-4.6, -2.4], [0, -3.2], [4.6, -2.2], [7, -0.2, 1], [4.6, 2.4], [0, 3.2], [-4.6, 2.6]], CAMOTE), trazoEn([[-4.4, -0.6, 0.3], [-1, -1.4, 0.8], [2.6, -1.2, 0.7], [4.4, -0.6, 0.3]], CAMOTE)], { holes: true }),
    pon('Papas', W, [papa([-5.8, 1.6, 1.3, -30]), papa([4.8, 5.4, 1.3, 20]), papa([2, 27, 1.1, 8])]),
    pon('Moraya', W, [en(pedazo, [-0.6, -6.6, 1.25, 20]), en(pedazo, [22.2, -2.6, 1.2, -30])]),
    // el durazno entero: redondo, con su surco calado
    pon('Durazno', W, [en(cada(12, (j): Nodo => { const a = (j / 12) * Math.PI * 2; return [Math.cos(a) * 3.5, Math.sin(a) * 3.3]; }), [16.4, 8, 1.5, 0]), trazoEn([[-1.2, -2.2, 0.3], [-1.8, 0, 0.62], [-1.2, 2.2, 0.3]], [16.4, 8, 1.5, 0])], { holes: true }),
    // la pera entera, echada, con su cabito y la luz calada
    pon('Pera', W, [en([[-4.6, 0], [-3.6, -2.6], [-0.6, -3.2], [1.6, -1.8], [3.4, -1.2], [4.6, 0], [3.4, 1.2], [1.6, 1.8], [-0.6, 3.2], [-3.6, 2.6]], [10.6, 18.2, 1.5, 32]),
      trazoEn([[-3.2, -0.6, 0.3], [-1.8, -1.6, 0.6], [0, -1.6, 0.3]], [10.6, 18.2, 1.5, 32])], { holes: true }),
    pon('Pera, cabito', W, trazoEn([[4.2, 0, 0.8], [5.2, -0.3, 0.7], [6, -0.9, 0.6]], [10.6, 18.2, 1.5, 32])),
    pon('Taza', W, [ov(taza.x, taza.y, taza.r), ov(taza.x, taza.y, taza.r - 1.4), ov(taza.x, taza.y, taza.r - 2.3)], { holes: true }),
    pon('Cebolla china', V, cada(8, (i) => { const a = i * 2.4 + 0.5, q = Math.sqrt((i + 0.6) / 8) * (taza.r - 4.4); return ov(taza.x + Math.cos(a) * q, taza.y + Math.sin(a) * q, 0.8, 0.66); })),
  ],
});
