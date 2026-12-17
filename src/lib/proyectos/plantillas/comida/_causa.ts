// Causa rellena en molde redondo, como sale en el menú limeño: la papa amarilla prensada con ají amarillo y limón, rellena
// de pollo con mayonesa; encima, la palta en tajadas abiertas en abanico, un copete de mayonesa, una rodaja de huevo duro,
// la aceituna de botija y el perejil; abajo, una hoja de lechuga y unos puntos de crema de ají en el plato.
// (El Comercio «Provecho», receta de causa limeña de pollo.)
import { azar, cada, copa, curva, hoja, ov, pincelada, poly, pon, type Nodo, type Pt } from '../_taller/_b';
import { loza, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
const CX = -0.6, CY = 0.6, RC = 12.4;
/** Tajada de palta: media luna larga, del centro de la causa hacia afuera. */
const tajada = (g: number, r0: number, r1: number, w: number) => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), p = (u: number, v: number): Nodo => [CX + 2 + u * c - v * s, CY - 3.2 + u * s + v * c];
  return curva([p(r0, 0), p(r0 + (r1 - r0) * 0.3, w * 0.9), p(r0 + (r1 - r0) * 0.75, w), p(r1, w * 0.4), p(r1 - 0.2, -w * 0.15), p(r0 + (r1 - r0) * 0.6, -w * 0.12)]);
};
const ABANICO = [204, 230, 256, 282];
const en = (g: number, u: number, v: number): Pt => { const a = (g * Math.PI) / 180; return [CX + 2 + u * Math.cos(a) - v * Math.sin(a), CY - 3.2 + u * Math.sin(a) + v * Math.cos(a)]; };

export const PLATO: Plato = {
  id: 'causa', nombre: 'Causa', region: 'Perú', de: 'Lima',
  etiquetas: 'causa, causa limeña, causa rellena, papa amarilla, palta, pollo, mayonesa, huevo, aceituna, entrada, criollo, perú, lima',
  dibujo: () => {
    const r = azar(5);
    const pintas = cada(40, (i) => { const t = i * 2.39996, q = Math.sqrt((i + 0.5) / 40) * (RC - 1.4); return ov(CX + Math.cos(t) * q + r(-0.4, 0.4), CY + Math.sin(t) * q + r(-0.4, 0.4), r(0.22, 0.4)); });
    return [
      ...loza(),
      // la hoja de lechuga de cama y los puntos de crema de ají
      pon('Lechuga', '#8cc04e', poly(copa(-6, 4, 15.6, 11.4, 21, 11, 0.16)), C('#4d8429')),
      pon('Lechuga, nervios', '#c2df84', [pincelada([[4, 5, 0.2], [-8, 5.6, 1], [-19.4, 3.4, 0.2]]), pincelada([[-8, 5.6, 0.2], [-14.2, 11.4, 0.5], [-16, 13, 0.15]]), pincelada([[-9.6, 5.2, 0.2], [-15.4, -1.8, 0.5], [-17, -3.6, 0.15]])]),
      pon('Crema de ají', '#f2a71c', [[13.4, 6.8, 1.2], [14.6, 2.4, 0.95], [12.2, 10.6, 0.8], [9.4, 13.4, 1.05], [5, 15.2, 0.8]].map(([x, y, q]) => ov(x, y, q)), C('#b66c06')),
      // la causa: papa amarilla prensada, con su sombra al pie del molde
      pon('Causa, sombra', '#b08a2a', ov(CX + 1, CY + 1.4, RC)),
      pon('Causa', '#f6c937', ov(CX, CY, RC), C('#b58410')),
      pon('Causa, prensado', '#e9b524', pintas),
      pon('Causa, canto', '#e3a91a', ov(CX, CY, RC) + ov(CX - 0.5, CY - 0.6, RC - 1), { holes: true }),
      // palta en abanico
      pon('Palta', '#a9c94f', ABANICO.map((g) => tajada(g, 1.4, 11.2, 3.1)), C('#3a6322')),
      pon('Palta, cáscara', '#3f6d25', ABANICO.map((g) => pincelada([[...en(g, 2.6, 2.1), 0.15], [...en(g, 6.6, 2.85), 0.75], [...en(g, 10.4, 1.5), 0.15]]))),
      pon('Palta, corazón', '#e4eca4', ABANICO.map((g) => pincelada([[...en(g, 2.2, 0.3), 0.2], [...en(g, 5.4, 0.55), 1.2], [...en(g, 9.4, 0.35), 0.2]]))),
      // copete de mayonesa, huevo, aceituna y perejil
      pon('Mayonesa', '#fbf3d4', curva([[3.6, 2.8], [5.4, 1.4], [7.6, 1.8], [8.6, 3.8], [7.8, 6], [5.4, 6.8], [3.4, 5.8], [2.8, 4.2]]), C('#c9b779')),
      pon('Mayonesa, vuelta', '#e9dcaa', [pincelada([[4, 4.6, 0.15], [5.6, 3, 0.5], [7.4, 3.4, 0.4], [7.2, 5, 0.15]])]),
      pon('Huevo duro', '#fefcf4', ov(-4.6, 5.2, 3.4), C('#bdb39c')),
      pon('Huevo, yema', '#f6c22c', ov(-4.5, 5.2, 1.7), C('#c98c0c')),
      pon('Aceituna', '#4b2337', poly(cada(20, (i) => { const t = (i / 20) * 6.283; return [1.4 + Math.cos(t) * 1.9 * Math.cos(0.5) - Math.sin(t) * 1.4 * Math.sin(0.5), 8.6 + Math.cos(t) * 1.9 * Math.sin(0.5) + Math.sin(t) * 1.4 * Math.cos(0.5)] as Pt; })), C('#1f0c16')),
      pon('Aceituna, luz', '#7b4a63', hoja([0.4, 7.8], [1.6, 8.3], 0.3)),
      pon('Perejil', '#2f7a34', [-60, -10, 40].map((g) => { const a = (g * Math.PI) / 180; return hoja([-1.6, 1.6], [-1.6 + Math.sin(a) * 3.2, 1.6 - Math.cos(a) * 3.2], 1.15, 0.2); }), C('#1d5422')),
    ];
  },
};
