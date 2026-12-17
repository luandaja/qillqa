// Lechón cusqueño, como se vende en San Pedro y en la plaza el día de Todos los Santos: una porción del lechón al horno con su
// piel dorada y crocante encima de la carne, un tamal abierto en su panca, una tajada de pan chuta de Oropesa y rodajas de
// rocoto. En plato de loza.
import type { Layer } from '../../../botones/model';
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import { loza, type Plato } from './_plato';
import { en, hojaEn, pt, pz, type Lugar, vajilla } from './_cuy-al-horno';

/** Tajada de pan chuta echada: la base plana, el lomo alto de corteza brillante y la miga con sus ojos. */
export const panChuta = (nombre: string, l: Lugar, semilla = 7): Layer[] => {
  const r = azar(semilla), k = l[2] ?? 1;
  const tajada: Nodo[] = [[-7.4, 3.6, 1], [7.4, 3.6, 1], [7.6, 1.4], [6.4, -1.6], [3.8, -3.8], [0, -4.6], [-3.8, -3.8], [-6.4, -1.6], [-7.6, 1.4]];
  const miga: Nodo[] = [[-6.2, 3, 1], [6.2, 3, 1], [6.2, 1.4], [5.2, -0.8], [3.2, -2.6], [0, -3.2], [-3.2, -2.6], [-5.2, -0.8], [-6.2, 1.4]];
  return [
    pz(nombre, '#9c561c', '#5a2e0c', en(tajada, l)),
    pon(`${nombre}, lustre`, '#c47a2c', hojaEn([-5.2, -2], [3.6, -3.6], 0.5, l, -0.6)),
    pz(`${nombre}, miga`, '#f3e0b4', '#c9a868', en(miga, l)),
    pon(`${nombre}, ojos de la miga`, '#dcc189', cada(9, () => ov(...pt(r(-4.6, 4.6), r(-1.6, 2.2), l), r(0.28, 0.5) * k, r(0.2, 0.34) * k))),
  ];
};

/** Tamal abierto en su panca, con el amarre de la misma hoja. */
export const tamal = (nombre: string, l: Lugar, masa = '#efc24e', hondo = '#9b7414'): Layer[] => [
  pz(`${nombre}, panca`, '#e6d4a0', '#a48a4c', en([[-9, 0, 1], [-5, -3.6], [0, -4.4], [5, -3.6], [9, 0, 1], [5, 3.6], [0, 4.4], [-5, 3.6]], l)),
  pon(`${nombre}, venas de la panca`, '#c2a865', [-2.6, 2.6].flatMap((v) => [hojaEn([-7.8, v * 0.3], [-4.6, v], 0.12, l, v * 0.1), hojaEn([4.6, v], [7.8, v * 0.3], 0.12, l, -v * 0.1)])),
  pz(nombre, masa, hondo, en([[-5.6, 0], [-4.6, -2.6], [0, -3.2], [4.6, -2.6], [5.6, 0], [4.6, 2.6], [0, 3.2], [-4.6, 2.6]], l)),
  pon(`${nombre}, sombra`, '#d29a2c', hojaEn([-4.6, 1.6], [4.6, 1.6], 0.8, l, 0.4)),
  pon(`${nombre}, huella de la panca`, '#d9ab3a', [-1.4, 0.2].map((v) => hojaEn([-4.4, v], [4.4, v], 0.16, l, -0.2))),
];

/** Rodajas de rocoto: el aro rojo, la pulpa clara y las pepas. */
export const rodajas = (nombre: string, lugares: readonly Lugar[]): Layer[] => [
  pz(nombre, '#cf2a24', '#7c1410', lugares.map((l) => en(cada(10, (j): Nodo => { const a = (j / 10) * 6.283; return [Math.cos(a) * 2.6 * (j % 2 ? 0.95 : 1), Math.sin(a) * 2.6 * (j % 2 ? 0.95 : 1)]; }), l))),
  pon(`${nombre}, pulpa`, '#f07a62', lugares.map((l) => en(cada(8, (j): Nodo => { const a = (j / 8) * 6.283; return [Math.cos(a) * 1.7, Math.sin(a) * 1.7]; }), l))),
  pon(`${nombre}, pepas`, '#f6e2a8', lugares.flatMap((l) => [ov(...pt(-0.5, -0.3, l), 0.3), ov(...pt(0.5, 0.1, l), 0.3), ov(...pt(-0.1, 0.6, l), 0.28)])),
];

export const PLATO: Plato = {
  tambien: ['Todos los Santos'],
  id: 'lechon', nombre: 'Lechón', region: 'Cusco', de: 'Cusco',
  etiquetas: 'lechón, chancho, horno, tamal, pan chuta, oropesa, todos los santos, cusco, comida, plato',
  dibujo: () => {
    const r = azar(29), L: Lugar = [-2.2, -4.6, 1.12, -10];
    // la piel reventada tiene el canto ondulado, de burbujas
    const BASE: Nodo[] = [[-9.6, -0.4], [-9, -5], [-3, -6.6], [4, -6.2], [9.2, -4.8], [10, 0.8], [8.8, 3], [0, 3.6], [-8.8, 3.4]];
    const piel: Nodo[] = BASE.flatMap(([x, y], i): Nodo[] => { const [u, v] = BASE[(i + 1) % BASE.length]; return cada(4, (j): Nodo => { const t = j / 4, px = x + (u - x) * t, py = y + (v - y) * t, cx = px, cy = py + 1.4, d = Math.hypot(px - 0.2, py + 1.4) || 1, b = j % 2 ? 0.32 : -0.1; return [px + ((px - 0.2) / d) * b, py + ((py + 1.4) / d) * b + (cy - cy)]; }); });
    const corte: Nodo[] = [[-8.8, 2.6], [0, 2.8], [8.8, 2.2], [8.4, 6.2], [0, 7], [-8.6, 6.6]];
    const reventada: string[] = [];
    for (let i = 0; i < 300 && reventada.length < 34; i++) { const u = r(-8, 8.4), v = r(-5, 1.6); if ((u / 9) ** 2 + ((v + 1.6) / 4.6) ** 2 > 1) continue; reventada.push(en(cada(6, (j): Nodo => { const a = (j / 6) * 6.283, q = r(0.7, 1.1); return [u + Math.cos(a) * 0.6 * q, v + Math.sin(a) * 0.42 * q]; }), L)); }
    return [
      ...vajilla(loza()),
      ...panChuta('Pan chuta', [10.6, 6.8, 1, -64]),
      ...tamal('Tamal', [-7.6, 11, 1, 14]),
      // la porción: el corte de la carne abajo y la piel encima
      pz('Lechón, carne', '#e0a07a', '#8a4a26', en(corte, L)),
      pon('Lechón, fibra', '#bd7848', [hojaEn([-7, 5], [-1, 5.6], 0.25, L, 0.2), hojaEn([1, 5.4], [7, 4.8], 0.25, L, 0.2), hojaEn([-4, 4], [3.6, 4], 0.2, L)]),
      pon('Lechón, grasa', '#f8ead0', en([[-8.8, 2.4], [0, 2.6], [8.8, 2], [8.6, 4.2], [0, 4.9], [-8.7, 4.7]], L)),
      pz('Lechón, piel', '#b8561a', '#5e2508', en(piel, L)),
      pon('Lechón, piel, brillo', '#d4762a', en([[-7.6, -3.6], [-2, -5.4], [5, -4.8], [7.6, -2.6], [2, -2.6], [-4, -1.8]], L)),
      pon('Lechón, piel tostada', '#86360c', [en([[9.2, -4.8], [10, 0.8], [8.8, 3], [4, 3.4], [7.6, 1], [8.2, -3.2]], L), en([[-9.6, -0.4], [-9, -5], [-6.4, -5.8], [-7.6, -2.6], [-8.2, 2.4], [-8.8, 3.4]], L)]),
      pon('Lechón, piel reventada', '#d9802e', reventada),
      pon('Lechón, cortes', '#5e2508', [hojaEn([-3.4, -6.2], [-2.6, 3.4], 0.3, L, 0.3), hojaEn([3.4, -6], [3, 3.4], 0.3, L, -0.2)]),
      ...rodajas('Rocoto', [[10.8, -9.8, 1, 0], [14.6, -6.4, 0.9, 30], [8, -14.2, 0.85, 60]]),
      // un cuerito suelto, crocante y enrollado
      pz('Cuerito', '#b2601a', '#6e3409', en([[-3, -1.2], [0, -2.2], [3, -1.4], [3.4, 0.6], [0.4, 1.4], [-2.8, 1]], [-15.2, -1.6, 1, 70])),
      pon('Cuerito, reventado', '#e59c45', [ov(...pt(-1, -0.4, [-15.2, -1.6, 1, 70]), 0.6, 0.4), ov(...pt(1.4, -0.2, [-15.2, -1.6, 1, 70]), 0.5, 0.36)]),
    ];
  },
};
