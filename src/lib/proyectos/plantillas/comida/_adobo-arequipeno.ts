// Adobo arequipeño: el desayuno del domingo en la picantería. El chancho en trozos grandes, macerado en chicha de jora y ají
// colorado, sale en su caldo rojo con la cebolla en gajos, en cazuela de barro; al lado, el pan de tres puntas para mojar.
import type { Plato } from './_plato';
import { azar, cada, curva, hoja, ov, pon, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string) => ({ stroke: 0.35, strokeColor: c });
const C = {
  barro: '#94431f', barroHondo: '#5c2410', labio: '#c8743f',
  caldo: '#ad2c17', caldoHondo: '#5d140a', grasa: '#e0692a',
  carne: '#c4643c', carneLado: '#8e3a1f', carneHondo: '#5a1f0e', gordo: '#f0cf9c',
  cebolla: '#cf7a96', cebollaHondo: '#7a2d4a',
  pan: '#d69843', panLuz: '#efc67c', panHondo: '#7a4818',
};
type P = readonly [number, number];
const va = (x: number, y: number, g: number, k = 1) => { const a = (g * Math.PI) / 180, c = Math.cos(a) * k, s = Math.sin(a) * k; return ([u, v]: P): [number, number] => [x + u * c - v * s, y + u * s + v * c]; };
const redondo = (x: number, y: number, r: number, m: (a: number) => number = () => 1, k = 30): Nodo[] => cada(k, (i) => { const a = (i / k) * Math.PI * 2; return [x + Math.cos(a) * r * m(a), y + Math.sin(a) * r * m(a)]; });

/** Cazuela de barro con sus dos orejas, vista desde arriba. */
const cazuela = (x: number, y: number, r: number): Layer[] => {
  const oreja = (g: number, dx = 0, dy = 0) => { const f = va(x + dx, y + dy, g); return curva([f([r - 1.2, -2.6]), f([r + 1, -2.3]), f([r + 2, -1.1]), f([r + 2.2, 0]), f([r + 2, 1.1]), f([r + 1, 2.3]), f([r - 1.2, 2.6])]); };
  return [
    pon('Cazuela, sombra', C.barroHondo, [curva(redondo(x + 0.6, y + 1, r)), oreja(160, 0.6, 1), oreja(-20, 0.6, 1)]),
    pon('Cazuela, orejas', C.barro, [oreja(160), oreja(-20)], K(C.barroHondo)),
    pon('Cazuela', C.barro, curva(redondo(x, y, r)), K(C.barroHondo)),
    pon('Cazuela, labio', C.labio, curva(redondo(x, y, r - 0.7)) + curva(redondo(x, y, r - 2.5)), { holes: true }),
  ];
};

export const PLATO: Plato = {
  id: 'adobo-arequipeno', nombre: 'Adobo arequipeño', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'adobo, adobo arequipeño, chancho, chicha de jora, pan de tres puntas, desayuno, domingo, picantería, arequipa, comida, plato',
  dibujo: () => {
    const r = azar(43);
    const X = -2.4, Y = -2, RC = 18.4, RI = RC - 2.5;
    // los trozos de chancho: carne y su capa de gordo, cada uno con su forma
    const trozos: [number, number, number, number][] = [[-7.4, -3.6, 20, 1.05], [0.6, 4.4, -30, 1.1], [-8.6, 7.6, 70, 0.92], [2.8, -5.4, 130, 0.9], [8.2, 3.4, -80, 0.8]];
    const BORDE: P[] = [[-3.4, -2.4], [-0.6, -2.8], [2.8, -2.6], [3.6, -0.2], [3.2, 2.4], [0, 2.9], [-3.2, 2.6], [-3.8, 0.2]];
    const trozo = (k: number) => BORDE.map(([u, v]) => [u * k + r(-0.25, 0.25), v * k + r(-0.25, 0.25)] as P);
    const formas = trozos.map(([x, y, g, k]) => ({ f: va(X + x, Y + y, g), p: trozo(k), k }));
    // gajos de cebolla: arcos de dos capas
    const gajo = (x: number, y: number, g: number, l: number) => { const f = va(X + x, Y + y, g); return curva([f([-l, 0]), f([-l * 0.5, -1.8]), f([l * 0.5, -1.8]), f([l, 0]), f([l * 0.45, -0.5]), f([-l * 0.45, -0.5])]); };
    const gajos: [number, number, number, number][] = [[-1.8, -10.4, 15, 3.6], [-12.4, 1.4, 100, 3.2], [7.2, 9.6, -40, 3.4], [-3.6, 11.8, 175, 2.8], [10.4, -3.6, 60, 2.8], [-3.2, 0.2, -60, 3]];
    const P3 = va(11.4, 11, 8);
    // redondo de tres puntas: tres cachetes que se juntan al medio
    const pan = cada(6, (i): Nodo => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? 5.6 : 7.4; return P3([Math.cos(a) * q, Math.sin(a) * q]); });
    return [
      ...cazuela(X, Y, RC),
      pon('Caldo', C.caldo, curva(redondo(X, Y, RI)), K(C.caldoHondo)),
      pon('Caldo, orilla', C.caldoHondo, curva(redondo(X, Y, RI - 0.1)) + curva(redondo(X + 0.7, Y + 0.9, RI - 1.2)), { holes: true }),
      pon('Grasa del ají', C.grasa, cada(22, () => { const a = r(0, 6.28), d = r(3, RI - 2.4); return ov(X + Math.cos(a) * d, Y + Math.sin(a) * d, r(0.35, 0.9), r(0.3, 0.7)); })),
      pon('Chancho, sombra', C.caldoHondo, formas.map(({ f, p }) => curva(p.map(([u, v]) => f([u + 0.5, v + 0.7]))))),
      pon('Chancho', C.carne, formas.map(({ f, p }) => curva(p.map(f))), K(C.carneHondo)),
      pon('Chancho, lado', C.carneLado, formas.map(({ f, p }) => curva([[...f(p[3]), 1], f(p[4]), f(p[5]), [...f(p[6]), 1], f([p[5][0] * 0.9, p[5][1] * 0.55]), f([p[4][0] * 0.62, p[4][1] * 0.5])] as Nodo[]))),
      pon('Chancho, gordo', C.gordo, formas.map(({ f, p }) => curva([[...f(p[7]), 1], f(p[0]), f(p[1]), [...f(p[2]), 1], f([p[1][0], p[1][1] * 0.62]), f([p[0][0] * 0.84, p[0][1] * 0.6])] as Nodo[])), K(C.carneHondo)),
      pon('Cebolla', C.cebolla, gajos.map(([x, y, g, l]) => gajo(x, y, g, l)), K(C.cebollaHondo)),
      pon('Cebolla, capa', C.cebollaHondo, gajos.map(([x, y, g, l]) => { const f = va(X + x, Y + y, g); return hoja(f([-l * 0.7, -0.75]), f([l * 0.7, -0.75]), 0.18, -0.35); })),
      // pan de tres puntas, apoyado en el borde
      pon('Pan, sombra', C.panHondo, curva(pan.map(([x, y]) => [x + 0.7, y + 1] as Nodo))),
      pon('Pan de tres puntas', C.pan, curva(pan), K(C.panHondo)),
      pon('Pan, lomos', C.panLuz, [0, 1, 2].map((i) => { const a = (i * 2 * Math.PI) / 3 - Math.PI / 2, q = (b: number, d: number) => P3([Math.cos(a + b) * d, Math.sin(a + b) * d]); return curva([q(-0.05, 6.2), q(-0.5, 4.2), q(-0.55, 2.4), q(-0.1, 2.2)]); })),
      pon('Pan, pliegues', C.panHondo, [0, 1, 2].map((i) => { const a = (i * 2 * Math.PI) / 3 + Math.PI / 6; return hoja(P3([Math.cos(a) * 0.4, Math.sin(a) * 0.4]), P3([Math.cos(a) * 4.2, Math.sin(a) * 4.2]), 0.28, 0.1); })),
    ];
  },
};
