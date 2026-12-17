// Kapchi de habas: el guiso cremoso de queso fresco, leche y ají amarillo con habas verdes peladas, servido con papa
// sancochada y huacatay picado y en rama encima. En plato de barro, como en las picanterías.
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import { barro, type Plato } from './_plato';
import { en, hojaEn, huacatay, luna, pz, type Lugar, vajilla } from './_cuy-al-horno';

export const PLATO: Plato = {
  id: 'kapchi', nombre: 'Kapchi', region: 'Cusco', de: 'Cusco',
  etiquetas: 'kapchi, capchi, habas, queso fresco, huacatay, papa, setas, cusco, comida, plato, sin carne',
  dibujo: () => {
    const r = azar(41);
    const crema = en(cada(16, (j): Nodo => { const a = (j / 16) * 6.283, q = 15.2 * (1 + Math.sin(a * 3 + 0.6) * 0.03); return [Math.cos(a) * q, Math.sin(a) * q * 0.96]; }), [-0.4, -0.6]);
    // las habas peladas, con su uñita; dentro de la crema y sin pisarse
    const habas: Lugar[] = [];
    for (let i = 0; i < 900 && habas.length < 15; i++) { const u = r(-12, 10), v = r(-12, 8); if (Math.hypot(u + 0.4, v + 0.6) > 12.4 || (u > 1 && v > 1) || habas.some(([p, q]) => Math.hypot(p - u, q - v) < 4.3)) continue; habas.push([u, v, 1, r(0, 360)]); }
    const haba: Nodo[] = [[-2.1, 0], [-1.6, -1.3], [0, -1.7], [1.6, -1.3], [2.1, 0], [1.6, 1.3], [0, 1.6], [-1.6, 1.3]];
    // las papas, partidas y metidas en el guiso: piel rosada y la pulpa clara
    const PAPAS: Lugar[] = [[7.2, 6.2, 1.25, -20], [1.2, 10.4, 1.1, 18], [10.8, -1.2, 1, 70]];
    const papa = (q: number): Nodo[] => cada(10, (j) => { const a = (j / 10) * 6.283; return [Math.cos(a) * 3.6 * q * (j % 3 ? 1 : 0.95), Math.sin(a) * 2.7 * q]; });
    const queso: string[] = cada(11, () => { const u = r(-11, 9), v = r(-11, 7), g = r(0, 360); return en([[-1.1, -0.7], [0.4, -1], [1.2, -0.2], [0.7, 0.9], [-0.6, 0.8]], [u, v, r(0.8, 1.2), g]); });
    return [
      ...vajilla(barro()),
      pz('Kapchi', '#f4dc8c', '#b48f34', crema),
      pon('Kapchi, sombra', '#e8c568', luna(-0.4, -0.6, 14.9, 14.3, 2.4, -20, 140)),
      pz('Papa, cáscara', '#9a4a52', '#5a2228', PAPAS.map((l) => en(papa(1), l))),
      pz('Papa', '#f6e3a6', '#b39350', PAPAS.map((l) => en(papa(0.84), l))),
      pon('Papa, sombra', '#e9cf82', PAPAS.map((l) => hojaEn([-2.4, 1.4], [2.4, 1.4], 0.5, l, 0.3))),
      pz('Habas', '#9cc95a', '#4b7520', habas.map((l) => en(haba, l))),
      pon('Habas, la raja', '#5e8a2c', habas.map((l) => hojaEn([-2, 0], [-0.4, 0.2], 0.22, l, 0.2))),
      pon('Habas, luz', '#c4e38c', habas.map((l) => hojaEn([-0.4, -1], [1.4, -0.7], 0.32, l, -0.1))),
      pz('Queso fresco', '#fffbef', '#c4b07c', queso),
      pon('Ají amarillo', '#e88a2a', cada(14, () => ov(r(-12, 11), r(-12, 10), r(0.22, 0.4)))),
      pon('Huacatay picado', '#3e6b25', cada(16, () => { const u = r(-11, 10), v = r(-12, 9), g = r(0, 6.28); return hojaEn([u - Math.cos(g) * 0.5, v - Math.sin(g) * 0.5], [u + Math.cos(g) * 0.5, v + Math.sin(g) * 0.5], 0.25, [0, 0]); })),
      ...huacatay('Huacatay', [[-6.4, -4.6, 1.3, -30], [-6.6, -4.2, 1.1, 40]]),
    ];
  },
};
