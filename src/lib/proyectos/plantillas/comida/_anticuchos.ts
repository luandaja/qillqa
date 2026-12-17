// Anticuchos de corazón, como los sirve la anticuchera de Lima: tres palitos de caña con sus trozos de corazón de res
// macerados en ají panca y marcados por la parrilla, la papa sancochada dorada en la misma brasa, un trozo de choclo y su
// pocillo de ají. (El Comercio, «Semana del anticucho»; Wikipedia, «Anticucho».)
import { azar, cada, hoja, masa, ov, pincelada, poly, pon, type Pt } from '../_taller/_b';
import { loza, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
const sup = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 28): Pt[] => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return cada(k, (i) => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c] as Pt; });
};
const corre = (f: readonly Pt[], dx: number, dy: number): Pt[] => f.map(([x, y]) => [x + dx, y + dy]);
// los palitos van en diagonal, del mango (abajo a la izquierda) a la punta
const G = -34, ga = (G * Math.PI) / 180, O: Pt = [-2.4, -0.6];
const en = (u: number, v: number): Pt => [O[0] + u * Math.cos(ga) - v * Math.sin(ga), O[1] + u * Math.sin(ga) + v * Math.cos(ga)];
const PALITOS = [-6.6, 0, 6.6], TROZOS = [-5.6, 0, 5.6];
const CHOCLO = { x: 9.6, y: 12, g: 22 };

export const PLATO: Plato = {
  id: 'anticuchos', nombre: 'Anticuchos', region: 'Perú', de: 'Lima',
  etiquetas: 'anticuchos, anticucho, corazón, parrilla, brasa, palito, ají panca, papa dorada, choclo, carretilla, noche, perú, lima',
  dibujo: () => {
    const r = azar(44);
    const trozos = PALITOS.flatMap((v, j) => TROZOS.map((u, i) => { const [x, y] = en(u + r(-0.4, 0.4) + (j - 1) * 0.8, v + r(-0.3, 0.3)); return { x, y, w: r(5, 5.6), h: r(4.6, 5.4), g: G + r(-10, 10), k: i + j }; }));
    const forma = trozos.map(({ x, y, w, h, g }) => sup(x, y, w, h, g, 3.2, 24).map(([a, b], i) => [a + Math.sin(i * 1.7 + x) * 0.22, b + Math.cos(i * 2.3 + y) * 0.22] as Pt));
    const granos = cada(3, (f) => cada(5, (c) => { const a = (CHOCLO.g * Math.PI) / 180, u = -3.7 + c * 1.84 + (f % 2) * 0.5, v = -1.4 + f * 1.4; return sup(CHOCLO.x + u * Math.cos(a) - v * Math.sin(a), CHOCLO.y + u * Math.sin(a) + v * Math.cos(a), 1.8, 1.36, CHOCLO.g, 2.4, 16); })).flat();
    const papas = [[14.4, 3.6, 70], [4.6, 15.6, -10]] as const;
    return [
      ...loza(),
      // papa dorada y choclo, abajo a la derecha
      pon('Papa, sombra', '#d6cdbd', papas.map(([x, y, g]) => poly(sup(x + 0.6, y + 0.8, 6.6, 5.2, g, 2.2, 24)))),
      pon('Papa dorada', '#efc35c', papas.map(([x, y, g]) => poly(sup(x, y, 6.6, 5.2, g, 2.2, 24))), C('#a8731a')),
      pon('Papa, tostado', '#cf8a2c', papas.flatMap(([x, y]) => [hoja([x - 1.8, y - 0.2], [x + 0.6, y - 1.2], 0.6, 0.2), hoja([x - 0.6, y + 1.2], [x + 1.8, y + 0.4], 0.5, -0.2)])),
      pon('Choclo, sombra', '#d6cdbd', masa(corre(sup(CHOCLO.x, CHOCLO.y, 10.4, 6, CHOCLO.g, 2.8), 0.6, 0.8))),
      pon('Choclo, coronta', '#d8bf6c', masa(sup(CHOCLO.x, CHOCLO.y, 10.4, 6, CHOCLO.g, 2.8)), C('#a68a36')),
      pon('Choclo, granos', '#f4e3a0', masa(...granos), C('#c3a656')),
      // pocillo de ají, arriba a la izquierda
      pon('Pocillo, sombra', '#d6cdbd', ov(-11.6, -9.6, 5)),
      pon('Pocillo', '#fbf8f0', ov(-12.2, -10.4, 5), C('#bfb59f')),
      pon('Ají', '#eda21d', ov(-12.2, -10.4, 3.7), C('#b06c08')),
      pon('Ají, huacatay', '#4f7d2a', cada(9, (i) => { const t = i * 2.4, q = Math.sqrt((i + 0.5) / 9) * 2.6, x = -12.2 + Math.cos(t) * q, y = -10.4 + Math.sin(t) * q; return hoja([x - 0.4, y], [x + 0.4, y + 0.3], 0.3); })),
      // los palitos de caña y el corazón
      pon('Palitos, sombra', '#cdc3b1', PALITOS.map((v) => { const a = en(-17.4, v), b = en(13.6, v); return pincelada([[a[0] + 0.5, a[1] + 0.8, 1.1], [b[0] + 0.5, b[1] + 0.8, 0.6]]); })),
      pon('Palitos de caña', '#dfbd78', PALITOS.map((v) => { const a = en(-17.4, v), b = en(13.6, v); return pincelada([[a[0], a[1], 1.1], [b[0], b[1], 0.6]]); }), C('#8e6a2a')),
      pon('Palitos, punta quemada', '#6e4522', PALITOS.map((v) => { const a = en(11.4, v), b = en(13.6, v); return pincelada([[a[0], a[1], 0.66], [b[0], b[1], 0.6]]); })),
      pon('Corazón, sombra', '#5c2a1a', masa(...forma.map((f) => corre(f, 0.5, 0.75)))),
      pon('Corazón', '#8e2f1f', masa(...forma), C('#4a120a')),
      pon('Corazón, ají panca', '#bd4f28', trozos.map(({ x, y, g }) => poly(sup(x - 0.5, y - 0.6, 3, 2.4, g + 20, 2.6, 18)))),
      pon('Corazón, parrilla', '#2c0e07', trozos.flatMap(({ x, y, g, k }) => { const a = ((g + 60) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [-1, 1].map((d) => { const mx = x + Math.cos(ga) * d * 1.2, my = y + Math.sin(ga) * d * 1.2, l = 1.5 + (k % 2) * 0.3; return pincelada([[mx - c * l, my - s * l, 0.2], [mx, my, 0.5], [mx + c * l, my + s * l, 0.2]]); }); })),
    ];
  },
};
