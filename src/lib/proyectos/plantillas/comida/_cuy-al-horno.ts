// Cuy al horno, como en Tipón y en Saylla: el cuy entero, abierto boca abajo con sus cuatro patas estiradas, la piel dorada y
// reventada del horno de leña; al lado papas nativas doradas, un rocoto relleno chico y unas ramas de huacatay, que es con lo que
// se rellena. Va en fuente ovalada de loza: sobre barro, el dorado del cuy se pierde.
import type { Layer } from '../../../botones/model';
import { azar, cada, curva, hoja, lleva, ov, pincelada, pon, type Nodo, type Pt } from '../_taller/_b';
import type { Plato } from './_plato';

/** Masa con su contorno fino en el tono hondo de la misma masa. */
export const pz = (nombre: string, fill: string, hondo: string, d: string | string[]): Layer => pon(nombre, fill, d, { stroke: 0.35, strokeColor: hondo });
/** La vajilla de `_plato`, con su capa «Plato» llamada «Vajilla»: en el botón y el sticker, «Plato» es el nombre del plato. */
export const vajilla = (capas: Layer[]): Layer[] => capas.map((l) => (l.name === 'Plato' ? { ...l, name: 'Vajilla' } : l));
/** Dónde va una pieza: x, y, tamaño y giro en grados. */
export type Lugar = readonly [x: number, y: number, k?: number, g?: number];
/** La forma llevada a su lugar y cerrada en curva. */
export const en = (pts: readonly Nodo[], [x, y, k = 1, g = 0]: Lugar, sx = 1) => curva(lleva(pts, x, y, k, g, sx));
/** Un punto llevado a su lugar. */
export const pt = (u: number, v: number, [x, y, k = 1, g = 0]: Lugar, sx = 1): Pt => { const a = (g * Math.PI) / 180; return [x + (u * sx * Math.cos(a) - v * Math.sin(a)) * k, y + (u * sx * Math.sin(a) + v * Math.cos(a)) * k]; };
/** Hoja entre dos puntos locales de la pieza. */
export const hojaEn = (a: Pt, b: Pt, w: number, l: Lugar, comba = 0, panza = 0.4) => hoja(pt(a[0], a[1], l), pt(b[0], b[1], l), w * (l[2] ?? 1), comba * (l[2] ?? 1), panza);
/** Pincelada con sus puntos locales: x, y y grosor. */
export const trazoEn = (p: readonly (readonly [number, number, number])[], l: Lugar) => pincelada(p.map(([u, v, w]) => [...pt(u, v, l), w * (l[2] ?? 1)] as const));

/** Media luna de sombra pegada al canto de un óvalo, entre los ángulos `a0` y `a1` (grados), de grosor `w` en el medio. */
export const luna = (cx: number, cy: number, rx: number, ry: number, w: number, a0 = -10, a1 = 150): string => {
  const k = 16, p = (t: number, d: number): Nodo => { const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180; return [cx + Math.cos(a) * (rx - d), cy + Math.sin(a) * (ry - d)]; };
  return curva([...cada(k + 1, (i) => p(i / k, 0)), ...cada(k - 1, (i) => { const t = 1 - (i + 1) / k; return p(t, w * Math.sin(Math.PI * t)); })]);
};

/* ---------- el cuy ---------- */

// boca abajo, la cabeza hacia +x: lomo ancho, cabeza roma sin cuello, orejas chicas pegadas atrás de los ojos
export const CUERPO: Nodo[] = [[-14.6, 0], [-13.8, -4.4], [-11, -7], [-6, -8.1], [0, -7.9], [4.6, -7.1], [8, -5.7], [10.4, -4.6], [12.8, -3.6], [15, -2.3], [16.5, -0.9], [16.9, 0], [16.5, 0.9], [15, 2.3], [12.8, 3.6], [10.4, 4.6], [8, 5.7], [4.6, 7.1], [0, 7.9], [-6, 8.1], [-11, 7], [-13.8, 4.4]];
const SOMBRA: Nodo[] = [[-14.4, 1.6], [-13.8, 4.4], [-11, 7], [-6, 8.1], [0, 7.9], [4.6, 7.1], [8, 5.7], [10.4, 4.6], [12.8, 3.6], [15, 2.3], [16.5, 0.9], [14.4, 1.6], [11, 2.8], [6, 4.6], [0, 5.6], [-6, 5.8], [-11, 5]];
export const OREJA: Nodo[] = [[11, -4], [11.2, -6.4], [10, -7.9], [8.2, -7.9], [7.4, -6.6], [7.8, -5], [9.2, -4.2]];
/** El cuy entero, en el lugar `l`. Sale en seis capas con el `nombre` delante. */
export const cuy = (nombre: string, l: Lugar, semilla = 5): Layer[] => {
  const r = azar(semilla), P = '#c4651f', HONDO = '#5b260b', TOSTADO = '#8d3b12', LUZ = '#e2913f', AMPOLLA = '#e39a48';
  const pata = (s: number, delante: boolean) => delante
    ? trazoEn([[3.8, 5.6 * s, 4], [5.6, 8 * s, 3.4], [7, 9.9 * s, 2.8]], l)
    : trazoEn([[-8.4, 5.6 * s, 5], [-10.4, 8 * s, 4], [-12, 9.9 * s, 3.2]], l);
  // dedos: cuatro adelante y tres atrás, cortitos y abiertos
  const dedos = (s: number, delante: boolean) => (delante ? [-50, -15, 20, 55] : [-35, 0, 35]).map((d) => {
    const [cx, cy] = delante ? [7.4, 10.6 * s] : [-12.6, 10.8 * s], base = Math.atan2(delante ? 0.8 * s : 0.7 * s, delante ? 0.5 : -0.6), a = base + (d * Math.PI) / 180 * s;
    return hojaEn([cx, cy], [cx + Math.cos(a) * 1.7, cy + Math.sin(a) * 1.7], 0.42, l);
  });
  const ampollas: string[] = [];
  for (let i = 0; i < 200 && ampollas.length < 12; i++) { const u = r(-11.6, 9), v = r(-6.4, 4.4); if ((u / 12.6) ** 2 + (v / 6.6) ** 2 > 1 || Math.abs(v) < 2.6 || ampollas.length && Math.abs(u) < 0) continue; ampollas.push(en(cada(7, (j): Nodo => { const a = (j / 7) * 6.283, q = r(0.7, 1.1); return [u + Math.cos(a) * 0.9 * q, v + Math.sin(a) * 0.55 * q]; }), l)); }
  return [
    pz(`${nombre}, patas`, P, HONDO, [1, -1].flatMap((s) => [pata(s, true), pata(s, false)])),
    pz(`${nombre}, dedos`, TOSTADO, HONDO, [1, -1].flatMap((s) => [...dedos(s, true), ...dedos(s, false)])),
    pz(nombre, P, HONDO, en(CUERPO, l)),
    pon(`${nombre}, lado de la sombra`, TOSTADO, en(SOMBRA, l)),
    pon(`${nombre}, lomo tostado`, '#a64916', en([[-13.2, -0.4], [-10, -2.6], [-3, -3.4], [4, -2.8], [8.6, -1.6], [10.4, -0.4], [8.6, 1], [4, 1.8], [-3, 2.2], [-10, 1.8]], l)),
    pon(`${nombre}, pliegue del cuello`, TOSTADO, hojaEn([9.6, -3.6], [9.2, 3.6], 0.45, l, 0.5)),
    pon(`${nombre}, luz`, LUZ, [hojaEn([-11.6, -5], [3.6, -6.6], 1.1, l, -0.6), hojaEn([5, -5.6], [12.6, -2.8], 0.8, l, -0.3), hojaEn([-12.6, 7.4], [-10.6, 9.2], 0.6, l), hojaEn([5, 7.4], [7, 9.6], 0.6, l)]),
    pon(`${nombre}, piel reventada`, AMPOLLA, ampollas),
    pz(`${nombre}, orejas`, TOSTADO, HONDO, [en(OREJA, l), en(OREJA.map(([u, v]): Nodo => [u, -v]), l)]),
    pz(`${nombre}, dientes`, '#f6ecd2', HONDO, en([[16.6, -0.7, 1], [17.9, -0.6, 1], [17.9, 0.6, 1], [16.6, 0.7, 1]], l)),
    pon(`${nombre}, ojos y hocico`, HONDO, [hojaEn([12.3, -2.9], [14.1, -2.3], 0.55, l, 0, 0.5), hojaEn([12.3, 2.9], [14.1, 2.3], 0.55, l, 0, 0.5), hojaEn([15.4, -1.3], [16.2, -0.5], 0.22, l), hojaEn([15.4, 1.3], [16.2, 0.5], 0.22, l)]),
  ];
};

/* ---------- lo que lo acompaña ---------- */

/** Papas nativas enteras, doradas al horno, con sus ojos; la de `partida` (índice) sale abierta en dos. */
export const papas = (nombre: string, lugares: readonly Lugar[], semilla = 3, partida = -1, piel = '#c98a2e', hondo = '#6b4310'): Layer[] => {
  const r = azar(semilla);
  const formas = lugares.map((): Nodo[] => cada(9, (j) => { const a = (j / 9) * 6.283, q = r(0.9, 1.06); return [Math.cos(a) * 3.2 * q, Math.sin(a) * 2.4 * q]; }));
  const enteras = lugares.map((l, i) => [l, formas[i]] as const).filter((_, i) => i !== partida);
  const abierta = partida >= 0 ? [lugares[partida], formas[partida]] as const : null;
  return [
    pz(nombre, piel, hondo, enteras.map(([l, f]) => en(f, l))),
    pon(`${nombre}, sombra`, '#9a6420', enteras.map(([l]) => hojaEn([-2.2, 1.4], [2.6, 1.2], 0.7, l, 0.5))),
    pon(`${nombre}, ojos`, hondo, enteras.flatMap(([l]) => [ov(...pt(-1, -0.6, l), 0.3 * (l[2] ?? 1)), ov(...pt(1.2, 0.2, l), 0.26 * (l[2] ?? 1)), ov(...pt(0.2, -1.4, l), 0.22 * (l[2] ?? 1))])),
    ...(abierta ? [
      pz(`${nombre}, la abierta`, piel, hondo, en(abierta[1], abierta[0])),
      pz(`${nombre}, por dentro`, '#f3cf55', '#b08a1c', en(abierta[1].map(([u, v]): Nodo => [u * 0.82, v * 0.78]), abierta[0])),
    ] : []),
  ];
};

/** Rocoto relleno: el rocoto con su queso gratinado arriba y la tapa con su cabito recostada al lado. */
export const rocotoRelleno = (nombre: string, l: Lugar): Layer[] => {
  const ROJO = '#cf2a24', HONDO = '#7c1410', VERDE = '#4c7a2c';
  const fruto: Nodo[] = cada(10, (j) => { const a = (j / 10) * 6.283, q = j % 2 ? 0.93 : 1; return [Math.cos(a) * 4.6 * q, Math.sin(a) * 4.4 * q]; });
  return [
    pz(nombre, ROJO, HONDO, en(fruto, l)),
    pon(`${nombre}, sombra`, '#a01c16', hojaEn([-3.4, 2.6], [3.6, 2.4], 1, l, 0.6)),
    pz(`${nombre}, queso gratinado`, '#f2d27a', '#b98a2a', en(cada(9, (j): Nodo => { const a = (j / 9) * 6.283; return [Math.cos(a) * 2.9 * (j % 3 ? 1 : 0.9), -0.4 + Math.sin(a) * 2.7]; }), l)),
    pon(`${nombre}, dorado del queso`, '#b9701f', [ov(...pt(-1, -1, l), 0.55 * (l[2] ?? 1), 0.4 * (l[2] ?? 1)), ov(...pt(1.1, 0.4, l), 0.5 * (l[2] ?? 1), 0.36 * (l[2] ?? 1)), ov(...pt(-0.4, 1, l), 0.34 * (l[2] ?? 1))]),
    pz(`${nombre}, tapa`, ROJO, HONDO, en([[4.2, -3.4], [6.4, -5.2], [8.4, -4.8], [8.8, -2.8], [7.2, -1.4], [5, -1.8]], l)),
    pz(`${nombre}, cabito`, VERDE, '#2b4a17', [en([[6.2, -4.6], [7.4, -5.4], [8.2, -4.4], [7.4, -3.2], [6.4, -3.4]], l), trazoEn([[7.4, -4.6, 0.8], [8.6, -6.2, 0.6], [8.4, -7.6, 0.4]], l)]),
  ];
};

/** Ramas de huacatay: tallo y hojitas angostas de a pares. */
export const huacatay = (nombre: string, lugares: readonly Lugar[], color = '#3e6b25', hondo = '#22401a'): Layer[] => [
  pz(nombre, color, hondo, lugares.flatMap((l) => [
    trazoEn([[0, 0, 0.5], [2.4, -0.4, 0.4], [4.8, 0, 0.25]], l),
    ...[0.9, 2, 3.1, 4.1].flatMap((u, i) => [1, -1].map((s) => hojaEn([u, -0.2 * (1 - i / 4)], [u + 1.1, s * 1.5 - 0.2], 0.32, l, 0, 0.5))),
    hojaEn([4.6, 0], [6.2, -0.2], 0.34, l),
  ])),
];

const fuenteLoza = (rx: number, ry: number): Layer[] => [
  pon('Fuente, sombra', '#cdbfa8', ov(0.6, 1, rx, ry)),
  pon('Fuente', '#f7f3ea', ov(0, 0, rx, ry)),
  pon('Fuente, fondo', '#ece5d6', ov(0, 0, rx * 0.8, ry * 0.76)),
  pon('Fuente, filete', '#9c2b22', ov(0, 0, rx - 1, ry - 1) + ov(0, 0, rx - 1.6, ry - 1.6), { holes: true }),
];

export const PLATO: Plato = {
  tambien: ['Día del Cusco'],
  id: 'cuy-al-horno', nombre: 'Cuy al horno', region: 'Cusco', de: 'Tipón, Cusco',
  etiquetas: 'cuy, horno, tipón, saylla, cusco, papas, rocoto, comida, plato, sierra',
  dibujo: () => [
    ...fuenteLoza(24, 17.4),
    ...huacatay('Huacatay', [[-17.2, -6, 1, 200], [-16, 7.4, 0.9, 160], [12.6, 10.2, 0.85, 20]]),
    ...cuy('Cuy', [-1.6, -1.2, 0.98, -8]),
    ...papas('Papas', [[-16.4, 0.2, 0.95, 80], [9.4, -11.6, 0.9, -20], [-9.4, 11.6, 0.95, 10], [3.2, 11.4, 0.85, -30]], 4, 3),
    ...rocotoRelleno('Rocoto relleno', [15.6, 4.6, 0.9, 0]),
  ],
};
