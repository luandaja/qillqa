// Rocoto relleno: en la picantería sale el rocoto entero, horneado con su picadillo, con el queso derretido encima y la tapa
// con su pecíolo puesta de medio lado; al costado, una tajada de pastel de papa. Todo en la chua de barro.
import { barro, type Plato } from './_plato';
import { azar, cada, curva, hoja, n, ov, pincelada, pon, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string) => ({ stroke: 0.35, strokeColor: c });
const C = {
  rocoto: '#c9241b', luz: '#e4503a', hondo: '#6f110b', sombra: '#9e1a12',
  queso: '#f6d77e', quesoHondo: '#a8711f', tostado: '#c9842c',
  pastel: '#e9ad46', papa: '#f8e6ad', verde: '#5e8d2c', verdeHondo: '#2c4a16',
};
type P = readonly [number, number];
/** Mueve y gira un punto local. */
const va = (x: number, y: number, g: number) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([u, v]: P): [number, number] => [x + u * c - v * s, y + u * s + v * c]; };
/** Contorno con lóbulos, como el del rocoto visto desde arriba. */
const lobos = (x: number, y: number, r: number, k: number, h: number, fase: number, mella: (i: number) => number = () => 0, m = 28): Nodo[] =>
  cada(m, (i) => { const a = (i / m) * Math.PI * 2, q = r * (1 - h + h * Math.sqrt(Math.abs(Math.cos((k * (a + fase)) / 2)))) + mella(i); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });

export const PLATO: Plato = {
  id: 'rocoto-relleno', nombre: 'Rocoto relleno', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'rocoto relleno, rocoto, queso, pastel de papa, picantería, arequipa, comida, plato',
  dibujo: () => {
    const r = azar(41);
    const X = -4.2, Y = -0.6, RR = 10.6;
    // el queso: una masa que se derrama por tres lados del rocoto
    const chorro = [4, 11, 18];
    const queso = cada(22, (i): Nodo => { const a = (i / 22) * Math.PI * 2, q = 7.8 + 0.5 * Math.cos(3 * a + 1) + (chorro.includes(i) ? 2.6 : chorro.some((c) => Math.abs(c - i) === 1) ? 0.9 : r(-0.3, 0.4)); return [X + 0.3 + Math.cos(a) * q, Y + 0.3 + Math.sin(a) * q]; });
    const tapa = va(5.4, -9.2, -28);
    // tajada de pastel de papa, recostada abajo a la derecha
    const pa = va(9.6, 9.8, -14);
    const caja = (w: number, h: number, dy = 0): Nodo[] => ([[-w, -h + dy], [w, -h + dy], [w, h + dy], [-w, h + dy]] as P[]).map((p) => [...pa(p), 1] as Nodo);
    const capas: Layer[] = [
      ...barro(),
      // pastel de papa
      pon('Pastel de papa, sombra', '#9a4523', curva(caja(6.4, 4.4, 0.9).map(([x, y, e]) => [x + 0.6, y + 0.3, e] as Nodo))),
      pon('Pastel de papa, canto', C.papa, curva(caja(6.2, 4.2, 0.9)), K(C.quesoHondo)),
      pon('Pastel de papa, capas', C.quesoHondo, [0.35, 0.65].map((t) => { const [a, b] = pa([-6.2, 3.3 + t * 1.8]), [c, d] = pa([6.2, 3.3 + t * 1.8]); return `M${n(a)} ${n(b)}L${n(c)} ${n(d)}L${n(c)} ${n(d + 0.32)}L${n(a)} ${n(b + 0.32)}Z`; })),
      pon('Pastel de papa', C.pastel, curva(caja(6.2, 3.6, -0.4)), K(C.quesoHondo)),
      pon('Pastel de papa, gratinado', C.tostado, cada(7, (i) => { const [x, y] = pa([r(-4.8, 4.8), r(-3, 2.2)]); return ov(x, y, r(0.5, 1.1), r(0.35, 0.7)); })),
      // el rocoto
      pon('Rocoto, sombra en el plato', '#9a4523', curva(lobos(X + 1.1, Y + 1.4, RR, 4, 0.1, 0.5))),
      pon('Rocoto', C.rocoto, curva(lobos(X, Y, RR, 4, 0.1, 0.5)), K(C.hondo)),
      pon('Rocoto, lado oscuro', C.sombra, curva([...cada(10, (i): Nodo => { const a = -0.25 + (i / 9) * 2.2, q = RR * (0.9 + 0.1 * Math.sqrt(Math.abs(Math.cos((4 * (a + 0.5)) / 2)))) - 0.25; return [X + Math.cos(a) * q, Y + Math.sin(a) * q]; }), ...cada(8, (i): Nodo => { const a = 1.95 - (i / 7) * 2.2, q = RR * 0.82; return [X + 0.9 + Math.cos(a) * q, Y + 0.9 + Math.sin(a) * q]; })])),
      pon('Rocoto, luz', C.luz, curva([...cada(9, (i): Nodo => { const a = 2.75 + (i / 8) * 1.75, q = RR * (0.9 + 0.1 * Math.sqrt(Math.abs(Math.cos((4 * (a + 0.5)) / 2)))) - 0.6; return [X + Math.cos(a) * q, Y + Math.sin(a) * q]; }), ...cada(7, (i): Nodo => { const a = 4.5 - (i / 6) * 1.75, q = RR * 0.74; return [X - 0.6 + Math.cos(a) * q, Y - 0.4 + Math.sin(a) * q]; })])),
      pon('Rocoto, pliegues', C.hondo, [0.5, 2.07, 3.64, 5.21].map((a) => { const q = (t: number) => [X + Math.cos(a - 0.5 + 0.06) * RR * t, Y + Math.sin(a - 0.5 + 0.06) * RR * t] as const; const [a1, b1] = q(0.83), [a2, b2] = q(0.99); return hoja([a1, b1], [a2, b2], 0.18); })),
      pon('Queso gratinado', C.queso, curva(queso), K(C.quesoHondo)),
      pon('Queso, dorado', C.tostado, [ov(X - 2.6, Y - 2.2, 1.6, 1.1), ov(X + 2.4, Y + 1.8, 1.2, 0.9), ov(X - 1, Y + 3.6, 0.9, 0.6), ov(X + 3.2, Y - 3, 0.8, 0.6), ov(X - 4.6, Y + 1.4, 0.7, 0.5)]),
      pon('Queso, burbujas', C.quesoHondo, [ov(X - 0.4, Y - 0.2, 0.35), ov(X + 1.2, Y - 1.8, 0.28), ov(X - 3.2, Y + 2.6, 0.3), ov(X + 0.8, Y + 4.6, 0.25), ov(X + 4.4, Y + 0.4, 0.3)]),
      // la tapa, puesta de lado, con su cáliz y su pecíolo
      pon('Tapa, sombra', C.hondo, curva(lobos(0, 0, 5.2, 4, 0.12, 0.2).map((p) => tapa([p[0] + 0.7, p[1] + 0.9])))),
      pon('Tapa', C.rocoto, curva(lobos(0, 0, 5.2, 4, 0.12, 0.2).map((p) => tapa([p[0], p[1]]))), K(C.hondo)),
      pon('Tapa, luz', C.luz, hoja(tapa([-3.8, 0.6]), tapa([-1.2, -3.6]), 0.8, 0.4)),
      pon('Cáliz', C.verde, curva(cada(12, (i): Nodo => { const a = (i / 12) * Math.PI * 2 + 0.3, q = i % 2 ? 2 : [2.9, 2.6, 3.1, 2.5, 2.8, 2.7][i / 2]; return tapa([0.4 + Math.cos(a) * q, 0.2 + Math.sin(a) * q]); })), K(C.verdeHondo)),
      pon('Pecíolo', C.verde, pincelada([[...tapa([0.4, 0.2]), 1.4], [...tapa([1.6, 2.4]), 1], [...tapa([1.4, 4.6]), 0.85], [...tapa([-0.2, 6.2]), 0.95]] as [number, number, number][]), K(C.verdeHondo)),
    ];
    return capas;
  },
};
