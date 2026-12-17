// Papa a la huancaína: papa blanca sancochada en rodajas gruesas sobre hojas de lechuga, bañada en la crema de ají amarillo
// con queso fresco, y encima huevo duro y aceituna de botija. La tradición la ata a las huancaínas que daban de comer a los
// obreros del Ferrocarril Central, de Lima a Huancayo; Indecopi la reconoce como especialidad tradicional garantizada de
// Huancayo. (Wikipedia, «Papa a la huancaína»; El Peruano, «La papa a la huancaína cumple su primer año como ETG».)
import { azar, cada, copa, hoja, masa, ov, pincelada, poly, pon, type Pt } from '../_taller/_b';
import { loza, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
const sup = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 28): Pt[] => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return cada(k, (i) => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c] as Pt; });
};
const PAPAS = [[-8.6, -4.4], [1.2, -9.4], [9.4, -2.6], [6.8, 7.6], [-3.8, 9.2], [0, 0]] as const;
const HUEVOS = [[-4.4, -3.6, -30], [4.6, 3.8, 40]] as const;
const ACEITUNAS = [[2.4, -5, 20], [-4.4, 4.4, -50], [6, -1.4, 80]] as const;

export const PLATO: Plato = {
  id: 'huancaina', nombre: 'Papa a la huancaína', region: 'Perú', de: 'Huancayo',
  etiquetas: 'papa a la huancaína, huancaína, papa, ají amarillo, queso fresco, huevo, aceituna, lechuga, entrada, criollo, perú, huancayo, lima',
  dibujo: () => {
    const r = azar(26);
    return [
      ...loza(),
      // la cama de lechuga, que se asoma por los lados
      pon('Lechuga', '#8cc04e', [poly(copa(-11.4, -6.4, 7.6, 9.6, 3, 8, 0.2)), poly(copa(9.6, -9.6, 8.4, 6.6, 7, 8, 0.2)), poly(copa(11.6, 9.4, 6.4, 7.4, 9, 8, 0.2)), poly(copa(-9.4, 11, 8.6, 5.6, 11, 8, 0.2))], C('#4d8429')),
      pon('Lechuga, nervios', '#c2df84', [pincelada([[-9.6, -3, 0.2], [-13, -9, 0.7], [-15.4, -13.4, 0.15]]), pincelada([[7, -7.4, 0.2], [12.4, -11.4, 0.7], [15.6, -13, 0.15]]), pincelada([[9.6, 7, 0.2], [13.4, 12.4, 0.6], [14.6, 15, 0.15]]), pincelada([[-6.4, 9.6, 0.2], [-13, 12.6, 0.6], [-16, 13.2, 0.15]])]),
      // rodajas de papa, bañadas en una sola laguna de crema: las de afuera asoman por el borde
      pon('Papas, sombra', '#c9b98c', PAPAS.map(([x, y]) => ov(x + 0.7, y + 0.9, 5.6, 5.3))),
      pon('Papa sancochada', '#f1e4b8', PAPAS.map(([x, y]) => ov(x, y, 5.6, 5.3)), C('#b99a4e')),
      pon('Crema, chorreado', '#d99f27', poly(copa(0.2, 0.6, 11.6, 11, 61, 9, 0.12))),
      pon('Crema huancaína', '#f6cd45', poly(copa(-0.2, 0.1, 11.6, 11, 61, 9, 0.12)), C('#b5800f')),
      pon('Crema, relieve', '#e6b232', PAPAS.map(([x, y]) => { const [a, b] = [x * 0.62, y * 0.62]; return hoja([a + 3.4, b - 1.6], [a - 1.4, b + 3.6], 1, 1.1); })),
      pon('Crema, luz', '#fbe38a', PAPAS.map(([x, y], i) => { const [a, b] = [x * 0.62, y * 0.62]; return hoja([a - 3, b + 0.6], [a + 0.2, b - 2.8], 0.6, -0.5 - (i % 2) * 0.2); })),
      // huevo duro y aceituna de botija
      pon('Huevo, sombra', '#c4901b', masa(...HUEVOS.map(([x, y, g]) => sup(x + 0.5, y + 0.7, 6, 4.6, g, 2.2)))),
      pon('Huevo duro', '#fefcf4', masa(...HUEVOS.map(([x, y, g]) => sup(x, y, 6, 4.6, g, 2.2))), C('#bdb39c')),
      pon('Huevo, yema', '#f3b51f', HUEVOS.map(([x, y]) => ov(x + 0.3, y + 0.2, 1.75)), C('#c38407')),
      pon('Aceitunas', '#4b2337', ACEITUNAS.map(([x, y, g]) => poly(sup(x, y, 3.6, 2.6, g, 2.2, 20))), C('#1f0c16')),
      pon('Aceitunas, luz', '#7b4a63', ACEITUNAS.map(([x, y, g]) => { const a = (g * Math.PI) / 180; return hoja([x - Math.cos(a) * 1 - 0.3, y - Math.sin(a) * 1 - 0.4], [x + Math.cos(a) * 0.4 - 0.3, y + Math.sin(a) * 0.4 - 0.4], 0.32); })),
      pon('Perejil', '#2f7a34', cada(6, () => { const x = r(-8, 8), y = r(-6, 8), g = r(0, 6.28); return hoja([x, y], [x + Math.cos(g) * 1.3, y + Math.sin(g) * 1.3], 0.5); })),
    ];
  },
};
