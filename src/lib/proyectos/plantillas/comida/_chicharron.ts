// Chicharrón de Saylla: trozos grandes de chancho fritos en su propia manteca, algunos con su costilla; con mote de maíz blanco
// grande, papas doradas en la misma olla, la sarza de cebolla roja con rocoto y unas ramas de hierbabuena encima. En plato
// enlozado, como en las chicharronerías del camino.
import type { Layer } from '../../../botones/model';
import { azar, cada, ov, pon, type Nodo } from '../_taller/_b';
import { enlozado, type Plato } from './_plato';
import { en, hojaEn, papas, pt, pz, trazoEn, type Lugar, vajilla } from './_cuy-al-horno';

/** Mote: granos grandes de maíz blanco pelado, con su ojito, amontonados en el círculo de radio `rr`. */
export const mote = (nombre: string, [x, y, rr]: readonly [number, number, number], k = 1, semilla = 13, cuantos = 14): Layer[] => {
  const r = azar(semilla), granos: Lugar[] = [];
  for (let i = 0; i < 800 && granos.length < cuantos; i++) { const a = r(0, 6.283), d = Math.sqrt(r(0, 1)) * rr, u = x + Math.cos(a) * d, v = y + Math.sin(a) * d; if (granos.some(([p, q]) => Math.hypot(p - u, q - v) < 2.9 * k)) continue; granos.push([u, v, k, r(0, 360)]); }
  const grano: Nodo[] = [[0, -1.7], [1.45, -1.25], [1.75, 0.3], [0.9, 1.75], [-0.9, 1.75], [-1.75, 0.3], [-1.45, -1.25]];
  return [
    pz(nombre, '#f6ecd0', '#9c875a', granos.map((l) => en(grano, l))),
    pon(`${nombre}, sombra`, '#ddd0ac', granos.map((l) => hojaEn([-1.2, 1], [1.2, 1], 0.4, l, 0.3))),
    pon(`${nombre}, ojitos`, '#e2c070', granos.map((l) => ov(...pt(0, -0.5, l), 0.55 * k, 0.4 * k))),
  ];
};

/** Hierbabuena: ramita con hojas ovaladas de a pares y su nervio. */
export const hierbabuena = (nombre: string, lugares: readonly Lugar[]): Layer[] => {
  const hojas = (l: Lugar) => [[1.2, 1], [3, 0.85], [4.6, 0.7]].flatMap(([u, s]) => [1, -1].map((g) => hojaEn([u, 0], [u + 1.2 * s, g * 2.8 * s], 1.1 * s, l, 0, 0.45))).concat(hojaEn([5.2, 0], [7.4, 0], 0.9, l));
  return [
    pz(`${nombre}, tallo`, '#3d7a2c', '#244a18', lugares.map((l) => trazoEn([[0, 0, 0.55], [3, 0, 0.45], [5.6, 0, 0.3]], l))),
    pz(nombre, '#4f9a3a', '#244a18', lugares.flatMap(hojas)),
    pon(`${nombre}, nervios`, '#2e6420', lugares.flatMap((l) => [[1.2, 1], [3, 0.85], [4.6, 0.7]].flatMap(([u, s]) => [1, -1].map((g) => hojaEn([u, 0], [u + 1 * s, g * 2.3 * s], 0.1, l))))),
  ];
};

export const PLATO: Plato = {
  id: 'chicharron', nombre: 'Chicharrón', region: 'Cusco', de: 'Saylla',
  etiquetas: 'chicharrón, chancho, saylla, mote, papa, hierbabuena, sarza, cebolla, cusco, domingo, comida, plato',
  dibujo: () => {
    const r = azar(31);
    // los trozos: macizos, de canto irregular, la costra dorada y los bordes más tostados
    const TROZOS: Lugar[] = [[-2.2, -11.6, 1.2, -12], [8.4, -8.4, 1.15, 28], [1.6, -2.2, 1.3, 8], [-9.6, -3.4, 1.15, -38], [11.8, 0.4, 1, 70]];
    const trozo = (l: Lugar) => en(cada(14, (j): Nodo => { const a = (j / 14) * 6.283 + 0.2, q = r(0.84, 1.06) * (j % 2 ? 0.94 : 1), u = Math.cos(a) * 5 * q, v = Math.sin(a) * 3.8 * q; return j % 4 ? [u, v] : [u, v, 1]; }), l);
    const grumo = (l: Lugar, u0: number, v0: number, w: number) => en(cada(7, (j): Nodo => { const a = (j / 7) * 6.283, q = r(0.6, 1.1); return [u0 + Math.cos(a) * w * q, v0 + Math.sin(a) * w * 0.7 * q]; }), l);
    return [
      ...vajilla(enlozado()),
      ...mote('Mote', [-10.4, 8.6, 6], 1, 13, 13),
      ...papas('Papas doradas', [[1.8, 10.8, 1.1, 10], [9.4, 12.6, 1, -30], [-1.8, 16.6, 0.95, 40]], 8, -1, '#e3a536', '#83520e'),
      // costillas que asoman
      pz('Costillas', '#f2e3bd', '#9a8456', [trazoEn([[3, -0.4, 1.2], [5.4, -0.8, 1.1], [6.6, -0.9, 1]], TROZOS[0]), trazoEn([[3.4, 0.6, 1.2], [5.8, 1.2, 1.1], [7, 1.4, 1]], TROZOS[1])]),
      pz('Chicharrón', '#a9561a', '#5a2508', TROZOS.map(trozo)),
      pon('Chicharrón, costra', '#d0832f', TROZOS.flatMap((l) => [grumo(l, -2, -1.6, 1.6), grumo(l, 1.4, -1.8, 1.2), grumo(l, -0.2, 0.4, 1), grumo(l, 2.6, 0.2, 0.8)])),
      pon('Chicharrón, tostado', '#6f300c', TROZOS.flatMap((l) => [hojaEn([-3.6, 2.2], [3.6, 2], 0.7, l, 0.5), grumo(l, -0.8, -1.2, 0.5), grumo(l, 2.8, -1.4, 0.4)])),
      // sarza: cebolla roja en pluma, en medias lunas finas, con tiras de rocoto
      pz('Sarza, cebolla', '#b4356e', '#6a1a3e', cada(9, (i) => { const g = i * 40 + r(-12, 12), u = 14.2 + Math.cos(i * 2.4) * 2.4 * r(0.4, 1), v = 7.2 + Math.sin(i * 2.4) * 2.4 * r(0.4, 1); return trazoEn(cada(7, (j) => { const a = -1.2 + j * 0.4; return [Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0.2 + Math.sin((j / 6) * Math.PI) * 0.8] as const; }), [u, v, 1, g]); })),
      pon('Sarza, cebolla clara', '#efb6cf', cada(5, (i) => { const g = i * 70 + 20, u = 14.2 + Math.cos(i * 1.7) * 2, v = 7.2 + Math.sin(i * 1.7) * 2; return trazoEn(cada(5, (j) => { const a = -0.8 + j * 0.4; return [Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0.15 + Math.sin((j / 4) * Math.PI) * 0.4] as const; }), [u, v, 1, g]); })),
      pz('Sarza, rocoto', '#d42a22', '#7c1410', cada(3, (i) => trazoEn([[-1.7, 0, 0.55], [1.7, 0, 0.55]], [12.8 + i * 1.6, 6 + (i % 2) * 2.4, 1, 30 + i * 55]))),
      ...hierbabuena('Hierbabuena', [[-6.4, -8, 1.25, -20], [4.6, -6.4, 1.1, 40]]),
    ];
  },
};
