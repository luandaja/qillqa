// Adobo cusqueño, el del desayuno: chancho macerado en chicha de jora y ají panca, cocido en su caldo con cebolla roja en
// gajos, servido en cuenco de barro y con su tajada de pan chuta al lado para mojar.
import type { Layer } from '../../../botones/model';
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import type { Plato } from './_plato';
import { en, hojaEn, luna, pt, pz, type Lugar } from './_cuy-al-horno';
import { panChuta } from './_lechon';

/** Cuenco hondo de barro visto desde arriba: el labio, la pared por dentro y el caldo. */
const cuenco = (x: number, y: number, r: number): Layer[] => [
  pon('Cuenco, sombra', '#5c2410', ov(x + 0.6, y + 1, r)),
  pon('Cuenco', '#c0703a', ov(x, y, r)),
  pon('Cuenco, labio', '#a65a2c', ov(x, y, r - 0.5) + ov(x, y, r - 1.6), { holes: true }),
  pon('Cuenco, pared', '#93441f', ov(x - 0.3, y - 0.5, r - 2.2)),
];

export const PLATO: Plato = {
  tambien: ['Día del Cusco'],
  id: 'adobo-cusqueno', nombre: 'Adobo cusqueño', region: 'Cusco', de: 'Cusco',
  etiquetas: 'adobo, chancho, chicha de jora, ají panca, caldo, pan chuta, desayuno, domingo, cusco, comida',
  dibujo: () => {
    const r = azar(53), X = -3.4, Y = -3.6, RC = 18;
    const caldo = en(cada(14, (j): Nodo => { const a = (j / 14) * 6.283; return [Math.cos(a) * 14.6 * r(0.98, 1.02), Math.sin(a) * 14.6 * r(0.98, 1.02)]; }), [X, Y + 0.4]);
    // los trozos de chancho, con su cuerito y su gordo
    const TROZOS: Lugar[] = [[X - 5, Y - 4.4, 1.1, -20], [X + 4.6, Y - 6, 1, 30], [X + 5, Y + 3.8, 1.05, -60], [X - 5.6, Y + 5, 1, 15], [X + 0.4, Y - 0.2, 0.95, 80]];
    const trozo = (l: Lugar) => en(cada(9, (j): Nodo => { const a = (j / 9) * 6.283, q = r(0.85, 1.06); return [Math.cos(a) * 3.6 * q, Math.sin(a) * 2.8 * q]; }), l);
    // gajos de cebolla roja, de capas
    const GAJOS: Lugar[] = [[X - 9.6, Y - 1.6, 1, 70], [X + 9.6, Y - 1, 1, -80], [X - 0.6, Y + 8.6, 1, 10], [X + 0.4, Y - 9.6, 0.9, 0]];
    const gajo = (s: number) => [[-2.6 * s, 0], [-1.4 * s, -1.6 * s], [1.4 * s, -1.6 * s], [2.6 * s, 0], [1.2 * s, -0.5 * s], [-1.2 * s, -0.5 * s]] as Nodo[];
    return [
      ...cuenco(X, Y, RC),
      pz('Caldo', '#8a2410', '#4e1206', caldo),
      pon('Caldo, sombra', '#6e1a0a', luna(X, Y + 0.4, 14.4, 14.4, 2.6, 200, 330)),
      pon('Caldo, gotas de grasa', '#c4461c', cada(16, () => { const a = r(0, 6.283), d = r(3, 13); return ov(X + Math.cos(a) * d, Y + Math.sin(a) * d, r(0.4, 0.9), r(0.3, 0.6)); })),
      pz('Chancho', '#b8683e', '#5e2a12', TROZOS.map(trozo)),
      pon('Chancho, cuerito', '#f0d8b0', TROZOS.map((l) => hojaEn([-3, -1.6], [3, -1.8], 0.7, l, -0.6))),
      pon('Chancho, ají panca', '#8e3a1a', TROZOS.flatMap((l) => [hojaEn([-2.6, 1.6], [2.8, 1.2], 0.5, l, 0.3), ov(...pt(0.8, 0.2, l), 0.5, 0.36)])),
      pz('Cebolla', '#c2577e', '#6e1f42', GAJOS.map((l) => en(gajo(1), l))),
      pon('Cebolla, capas', '#eab0c8', GAJOS.flatMap((l) => [en(gajo(0.66), [...pt(0, -0.35, l), 1, l[3]] as Lugar)])),
      pon('Cebolla china', '#5e9a34', cada(12, () => { const a = r(0, 6.283), d = r(2, 12), u = X + Math.cos(a) * d, v = Y + Math.sin(a) * d; return ov(u, v, 0.5, 0.42); })),
      ...panChuta('Pan chuta', [12.2, 13.4, 0.92, -40]),
    ];
  },
};
