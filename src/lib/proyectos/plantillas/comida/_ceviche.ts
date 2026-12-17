// Ceviche clásico de Lima, como lo sirve la cevichería: plato hondo de loza, una hoja de lechuga de cama, el pescado en
// cubos bañado en su leche de tigre, la cebolla roja en pluma encima con el ají limo y el culantro picados, y a los lados
// su camote y su trozo de choclo. (El Comercio, «Receta de cebiche mixto»; Infobae, «Receta de ceviche», 2026.)
import { azar, cada, copa, hoja, masa, ov, pincelada, poly, pon, type Pt } from '../_taller/_b';
import { R, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
/** Cuadrado o tira de esquinas redondas (superelipse), girado `g` grados. */
const sup = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 28): Pt[] => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return cada(k, (i) => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c] as Pt; });
};
const corre = (f: readonly Pt[], dx: number, dy: number): Pt[] => f.map(([x, y]) => [x + dx, y + dy]);

/** Plato hondo de loza: el ala ancha con su filete y el pozo, con la pared de arriba a la sombra. */
const hondo = (filete: string) => [
  pon('Plato hondo, sombra', '#c9c0b0', ov(0.5, 0.9, R)),
  pon('Plato hondo', '#f7f3ec', ov(0, 0, R), C('#cfc6b6')),
  pon('Plato hondo, filete', filete, ov(0, 0, R - 1.1) + ov(0, 0, R - 1.7), { holes: true }),
  pon('Plato hondo, pozo', '#ece6da', ov(0, 0, 18.2), C('#d3cab9')),
  pon('Plato hondo, pared en sombra', '#dcd3c3', ov(0, 0, 18.2) + ov(0.9, 1.3, 16.4), { holes: true }),
];

export const PLATO: Plato = {
  tambien: ['Fiestas Patrias'],
  id: 'ceviche', nombre: 'Ceviche', region: 'Perú', de: 'Lima',
  etiquetas: 'ceviche, cebiche, pescado, limón, leche de tigre, camote, choclo, cevichería, mar, verano, perú, lima',
  dibujo: () => {
    const r = azar(31);
    // el pescado en un montón, del centro hacia la izquierda
    const cubos: Pt[] = [];
    for (let i = 0; i < 400 && cubos.length < 19; i++) {
      const x = r(-11.4, 8), y = r(-9.4, 8.4);
      if (((x + 1.8) / 9.8) ** 2 + ((y + 0.2) / 8.8) ** 2 > 1 || cubos.some(([a, b]) => Math.hypot(a - x, b - y) < 3.9)) continue;
      cubos.push([x, y]);
    }
    const cara = cubos.map(([x, y]) => sup(x, y, r(4, 4.6), r(3.7, 4.3), r(-40, 40), 5));
    const pluma = cada(10, (i) => { const x = r(-9.6, 5.4), y = r(-7.4, 6.2), g = r(0, Math.PI), l = r(3, 3.9); return [[x - Math.cos(g) * l, y - Math.sin(g) * l], [x + Math.cos(g) * l, y + Math.sin(g) * l], r(-1.4, 1.4)] as const; });
    const aros = cada(9, () => [r(-10, 6), r(-7.6, 7)] as Pt);
    const choclo = { x: -8.4, y: 11.2, g: -28 };
    const granos = cada(4, (f) => cada(6, (c) => { const a = (choclo.g * Math.PI) / 180, u = -4.6 + c * 1.84 + (f % 2) * 0.5, v = -2.1 + f * 1.4; return sup(choclo.x + u * Math.cos(a) - v * Math.sin(a), choclo.y + u * Math.sin(a) + v * Math.cos(a), 1.8, 1.36, choclo.g, 2.4, 16); })).flat();
    return [
      ...hondo('#2b6c8f'),
      // cama de lechuga, asomando por detrás
      pon('Lechuga', '#8cc04e', poly(copa(-1.6, -7.4, 15, 9.6, 4, 10, 0.18)), C('#4d8429')),
      pon('Lechuga, nervios', '#c2df84', [pincelada([[-1.4, 1, 0.2], [-2.2, -6, 0.9], [-3.4, -14.2, 0.3]]), pincelada([[-2.2, -6.4, 0.2], [-8.6, -10.4, 0.5], [-12.4, -10.2, 0.15]]), pincelada([[-2, -8.6, 0.2], [4.4, -12.4, 0.5], [9.8, -11.6, 0.15]])]),
      // leche de tigre
      pon('Leche de tigre', '#efe8cf', poly(copa(0.2, 1.6, 14.4, 12.8, 8, 9, 0.06)), C('#cbbd93')),
      // camote glaseado y trozo de choclo, a los costados
      pon('Camote, sombra', '#cdbd99', masa(sup(12.6, 5, 9, 7, 64, 2.4))),
      pon('Camote', '#ec8a2c', masa(sup(12, 4.2, 9, 7, 64, 2.4)), C('#a9530f')),
      pon('Camote, corazón', '#f6ab4f', masa(sup(11.8, 3.9, 6, 4.4, 64, 2.4))),
      pon('Choclo, sombra', '#cdbd99', masa(corre(sup(choclo.x, choclo.y, 12.4, 7.4, choclo.g, 2.8), 0.6, 0.8))),
      pon('Choclo, coronta', '#d8bf6c', masa(sup(choclo.x, choclo.y, 12.4, 7.4, choclo.g, 2.8)), C('#a68a36')),
      pon('Choclo, granos', '#f4e3a0', masa(...granos), C('#c3a656')),
      // el pescado en cubos
      pon('Pescado, canto', '#ddd2bb', masa(...cara.map((f) => corre(f, 0.45, 0.6)))),
      pon('Pescado', '#faf6ec', masa(...cara), C('#b7a98d')),
      // encima: cebolla en pluma, ají limo y culantro
      pon('Cebolla roja', '#c2558f', pluma.map(([a, b, c]) => hoja(a as Pt, b as Pt, 0.9, c)), C('#6c1c4d')),
      pon('Cebolla, corazón', '#efc8de', pluma.map(([[ax, ay], [bx, by], c]) => hoja([ax + (bx - ax) * 0.14, ay + (by - ay) * 0.14], [bx - (bx - ax) * 0.14, by - (by - ay) * 0.14], 0.36, c * 0.9))),
      pon('Ají limo rojo', '#d4262c', aros.slice(0, 6).map(([x, y]) => ov(x, y, 0.95) + ov(x, y, 0.48)), { holes: true }),
      pon('Ají limo amarillo', '#f2bb1e', aros.slice(6).map(([x, y]) => ov(x, y, 0.95) + ov(x, y, 0.48)), { holes: true }),
      pon('Culantro', '#2f7a34', cada(14, () => { const x = r(-10.4, 6.6), y = r(-7.8, 7.2), g = r(0, 6.28); return hoja([x, y], [x + Math.cos(g) * 1.5, y + Math.sin(g) * 1.5], 0.55); })),
    ];
  },
};
