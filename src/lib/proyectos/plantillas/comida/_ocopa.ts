// Ocopa arequipeña: papas sancochadas en rodajas gruesas sobre una hoja de lechuga, bañadas en la crema de huacatay, ají mirasol,
// maní y queso, que en Arequipa sale verdosa; encima, huevo duro en mitades, aceitunas de botija y una ramita de huacatay.
import { enlozado, type Plato } from './_plato';
import { cada, curva, hoja, ov, pincelada, pon, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string, w = 0.35) => ({ stroke: w, strokeColor: c });
const C = {
  lechuga: '#9cc65a', lechugaHondo: '#4b7420',
  papa: '#f2d98c', papaHondo: '#a5863a',
  crema: '#a89d3a', cremaLuz: '#cbbf66', cremaHondo: '#5c5416',
  clara: '#fffaf0', claraHondo: '#c2b48e', yema: '#f3bb27',
  aceituna: '#4a2242', aceitunaLuz: '#7b4b70', huacatay: '#33612a',
};
type P = readonly [number, number];
const va = (x: number, y: number, g: number) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([u, v]: P): [number, number] => [x + u * c - v * s, y + u * s + v * c]; };

export const PLATO: Plato = {
  id: 'ocopa', nombre: 'Ocopa', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'ocopa, ocopa arequipeña, papa, huacatay, maní, huevo, aceituna, entrada, picantería, arequipa, comida, plato',
  dibujo: () => {
    // tres rodajas gruesas de papa, cada una con su cucharada de crema que se escurre por un lado
    const papas: [number, number, number, number][] = [[-6.8, -3.6, 6.4, 0.4], [3.2, -6.8, 6.2, 2.2], [6.8, 3.8, 6.3, 4.1]];
    // la crema: una sola masa que cubre las tres y se junta entre ellas
    const cx = papas.reduce((a, p) => a + p[0], 0) / 3, cy = papas.reduce((a, p) => a + p[1], 0) / 3;
    const rayo = cada(40, (i) => { const a = (i / 40) * Math.PI * 2, u = Math.cos(a), v = Math.sin(a); return Math.max(5.2, ...papas.map(([x, y, rr]) => { const dx = x - cx, dy = y - cy, t = dx * u + dy * v, q = rr * 0.84, h = q * q - (dx * dx + dy * dy - t * t); return h > 0 ? t + Math.sqrt(h) : 0; })); });
    const suave = rayo.map((q, i) => (rayo[(i + 39) % 40] + 2 * q + rayo[(i + 1) % 40]) / 4);
    const charco = curva(suave.map((q, i): Nodo => { const a = (i / 40) * Math.PI * 2; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }));
    const borde = (x: number, y: number, rr: number, f: number, dx = 0, dy = 0) => curva(cada(14, (i): Nodo => { const a = (i / 14) * Math.PI * 2, q = rr * (1 + 0.05 * Math.cos(3 * a + f)); return [x + dx + Math.cos(a) * q, y + dy + Math.sin(a) * q * 0.92]; }));
    const baño = (x: number, y: number, rr: number, f: number) => curva(cada(18, (i): Nodo => { const a = (i / 18) * Math.PI * 2, chorro = Math.max(0, Math.cos(a - 1.2 - f * 0.3)) ** 6, q = rr * (1.04 + 0.05 * Math.sin(5 * a + f) + 0.3 * chorro); return [x - 0.5 + Math.cos(a) * q, y - 0.6 + Math.sin(a) * q * 0.92]; }));
    const mitad = (x: number, y: number, g: number) => { const f = va(x, y, g); return { clara: curva([f([-3, 0]), f([-2.2, -2.1]), f([0, -2.6]), f([2.4, -2.1]), f([3.4, 0]), f([2.4, 2.1]), f([0, 2.6]), f([-2.2, 2.1])]), yema: curva([f([-1.4, 0]), f([-0.8, -1.35]), f([0.6, -1.45]), f([1.6, -0.1]), f([0.6, 1.4]), f([-0.8, 1.35])]) }; };
    const huevos = [mitad(-6, 8.2, -24), mitad(-0.8, 11.4, 18)];
    const aceitunas: [number, number, number][] = [[-1.8, -2.6, 20], [9.2, -3.4, 100], [-12.4, 3.8, 140]];
    const lechuga = curva(cada(30, (i): Nodo => { const a = (i / 30) * Math.PI * 2, q = 16.6 + (i % 2 ? -1.3 : 0.4) + 0.8 * Math.cos(2 * a); return [Math.cos(a) * q, Math.sin(a) * q * 0.94]; }));
    const capas: Layer[] = [
      ...enlozado(),
      pon('Lechuga', C.lechuga, lechuga, K(C.lechugaHondo)),
      pon('Lechuga, nervios', C.lechugaHondo, [...[-150, -95, -40, 15, 70, 125, 180].map((g) => { const a = (g * Math.PI) / 180; return hoja([Math.cos(a) * 9, Math.sin(a) * 8.6], [Math.cos(a) * 16.4, Math.sin(a) * 15.4], 0.18, 0.4); })]),
      pon('Papas, sombra', C.papaHondo, papas.map(([x, y, rr, f]) => borde(x, y, rr, f, 0.5, 0.7))),
      pon('Papas', C.papa, papas.map(([x, y, rr, f]) => borde(x, y, rr, f)), K(C.papaHondo)),
      pon('Crema de ocopa', C.crema, charco, K(C.cremaHondo)),
      pon('Crema, lomos', C.cremaHondo, papas.map(([x, y, rr]) => pincelada(cada(7, (i) => { const a = 0.1 + (i / 6) * 1.5; return [x + Math.cos(a) * rr * 0.62, y + Math.sin(a) * rr * 0.6, i % 6 ? 0.45 : 0.1] as [number, number, number]; })))),
      pon('Crema, luz', C.cremaLuz, papas.map(([x, y, rr]) => pincelada(cada(7, (i) => { const a = 3.3 + (i / 6) * 1.6; return [x + Math.cos(a) * rr * 0.46, y + Math.sin(a) * rr * 0.42, i % 6 ? 2 : 0.3] as [number, number, number]; })))),
      pon('Huevo, clara', C.clara, huevos.map((h) => h.clara), K(C.claraHondo)),
      pon('Huevo, yema', C.yema, huevos.map((h) => h.yema), K('#b5861a', 0.3)),
      pon('Aceitunas de botija', C.aceituna, aceitunas.map(([x, y, g]) => { const f = va(x, y, g); return curva([f([-1.9, 0]), f([-1.1, -1.3]), f([1.1, -1.3]), f([1.9, 0]), f([1.1, 1.3]), f([-1.1, 1.3])]); }), K('#26101f')),
      pon('Aceitunas, luz', C.aceitunaLuz, aceitunas.map(([x, y, g]) => { const f = va(x, y, g); return hoja(f([-1.2, -0.55]), f([0.7, -0.85]), 0.32, 0.05); })),
      pon('Huacatay', C.huacatay, [pincelada([[1.6, 1.4, 0.3], [3.4, 0.4, 0.45], [5.8, 0, 0.3]]), ...[[2.4, 0.8, -130], [3.2, 0.4, 40], [4.2, 0.1, -120], [5, 0, 50], [5.8, 0, -40]].map(([x, y, g]) => { const a = (g * Math.PI) / 180; return hoja([x, y], [x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2], 0.45); })]),
    ];
    return capas;
  },
};
