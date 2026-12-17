// Ají de gallina, el de la casa limeña: la crema amarilla de ají con la gallina deshilachada, servida sobre papa amarilla
// sancochada, con huevo duro en mitades y aceituna de botija encima, y al lado el arroz blanco en molde.
// (El Comercio «Provecho», receta de ají de gallina.)
import { azar, cada, copa, hoja, masa, ov, poly, pon, type Pt } from '../_taller/_b';
import { loza, R, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
const sup = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 28): Pt[] => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return cada(k, (i) => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c] as Pt; });
};
const ARROZ = { x: 9.2, y: -6.6, r: 7.4 };
const HUEVOS = [[-7.4, -5.2, -24], [-1.4, -7.8, 30]] as const;
const ACEITUNAS = [[-9.6, 4.6, 40], [2.6, 3.2, -20], [-3.6, -1.4, 70]] as const;

export const PLATO: Plato = {
  id: 'aji-de-gallina', nombre: 'Ají de gallina', region: 'Perú', de: 'Lima',
  etiquetas: 'ají de gallina, gallina, pollo, ají amarillo, crema, papa amarilla, huevo, aceituna, arroz, criollo, almuerzo, perú, lima',
  dibujo: () => {
    const r = azar(17);
    const hebras = cada(40, () => { let x = 0, y = 0; for (let i = 0; i < 40; i++) { x = r(-14, 7); y = r(-8, 14); if (((x + 3.6) / 10.6) ** 2 + ((y - 3.2) / 9.4) ** 2 < 1 && Math.hypot(x - ARROZ.x, y - ARROZ.y) > ARROZ.r + 1.2) break; } const g = r(0, 6.28), l = r(1.2, 2.2), c = Math.cos(g), s = Math.sin(g), b = r(-0.5, 0.5); return [x, y, c, s, l, b] as const; });
    const hebra = ([x, y, c, s, l, b]: readonly number[], w: number) => hoja([x - c * l, y - s * l], [x + c * l, y + s * l], w * 0.5, b);
    const granos = cada(32, (i) => { const t = i * 2.39996, q = Math.sqrt((i + 0.5) / 32) * (ARROZ.r - 1.1); return hoja([ARROZ.x + Math.cos(t) * q - 0.6, ARROZ.y + Math.sin(t) * q - 0.3], [ARROZ.x + Math.cos(t) * q + 0.6, ARROZ.y + Math.sin(t) * q + 0.3], 0.26); });
    const huevo = HUEVOS.map(([x, y, g]) => sup(x, y, 6.4, 4.8, g, 2.2));
    return [
      ...loza(R, '#2c6a4c'),
      // papa amarilla sancochada, asomando debajo de la crema
      pon('Papa, sombra', '#d6cdbd', [ov(5.6, 11.8, 4.6, 3.8), ov(11.4, 6.2, 4.2, 3.6)]),
      pon('Papa amarilla', '#f7dd8a', [ov(4.9, 11, 4.6, 3.8), ov(10.7, 5.4, 4.2, 3.6)], C('#c0952f')),
      // la crema con la gallina
      pon('Crema, sombra', '#c99a2a', poly(copa(-2.6, 4.4, 12.6, 10.6, 6, 7, 0.05))),
      pon('Crema de ají', '#f0b631', poly(copa(-3.2, 3.4, 12.6, 10.6, 6, 7, 0.05)), C('#a9700b')),
      pon('Crema, luz', '#f7c950', [hoja([-12.4, 0.4], [-6, -4.6], 1.6, 0.6), hoja([-10.6, 8.6], [-3.4, 11], 1.3, -0.4), hoja([-1.6, 0.4], [3.6, 4.4], 1.2, 0.3)]),
      pon('Gallina deshilachada, sombra', '#d18f16', hebras.map((h) => hebra([h[0] + 0.35, h[1] + 0.45, h[2], h[3], h[4], h[5]], 0.9))),
      pon('Gallina deshilachada', '#fae6a4', hebras.map((h) => hebra(h, 0.8))),
      // arroz blanco en molde
      pon('Arroz, sombra', '#d6cdbd', ov(ARROZ.x + 0.7, ARROZ.y + 1, ARROZ.r)),
      pon('Arroz', '#fcfbf5', ov(ARROZ.x, ARROZ.y, ARROZ.r), C('#c2bba8')),
      pon('Arroz, granos', '#e7e2d3', granos),
      // huevo duro en mitades y aceituna de botija
      pon('Huevo, sombra', '#c58a12', masa(...huevo.map((f) => f.map(([x, y]) => [x + 0.5, y + 0.7] as Pt)))),
      pon('Huevo duro', '#fefcf4', masa(...huevo), C('#bdb39c')),
      pon('Huevo, yema', '#f6c22c', HUEVOS.map(([x, y]) => ov(x + 0.3, y + 0.2, 1.8)), C('#c98c0c')),
      pon('Aceitunas', '#4b2337', ACEITUNAS.map(([x, y, g]) => poly(sup(x, y, 3.6, 2.6, g, 2.2, 20))), C('#1f0c16')),
      pon('Aceitunas, luz', '#7b4a63', ACEITUNAS.map(([x, y, g]) => { const a = (g * Math.PI) / 180; return hoja([x - Math.cos(a) * 1 - 0.3, y - Math.sin(a) * 1 - 0.4], [x + Math.cos(a) * 0.4 - 0.3, y + Math.sin(a) * 0.4 - 0.4], 0.32); })),
      pon('Perejil', '#3a8536', cada(9, () => { const x = r(-12, 4), y = r(-2, 11), g = r(0, 6.28); return hoja([x, y], [x + Math.cos(g) * 1.4, y + Math.sin(g) * 1.4], 0.5); })),
    ];
  },
};
