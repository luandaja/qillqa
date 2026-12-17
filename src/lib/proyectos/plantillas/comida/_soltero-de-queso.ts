// Soltero de queso: la entrada fresca de la picantería, todo picado del mismo tamaño y mezclado con su aliño de vinagre y aceite:
// queso fresco en cubos, habas peladas, choclo desgranado, cebolla roja, tomate, rocoto, aceituna de botija y hojitas de huacatay.
import { loza, type Plato } from './_plato';
import { azar, curva, hoja, ov, pon, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string, w = 0.3) => ({ stroke: w, strokeColor: c });
const C = {
  haba: '#a9c868', habaHondo: '#4f7524',
  choclo: '#f4d250', chocloHondo: '#a8851c',
  queso: '#fffaf0', quesoLado: '#e3d5ae', quesoHondo: '#ab9965',
  tomate: '#e6452f', rocoto: '#b81a17', rojoHondo: '#6c0f0b',
  cebolla: '#a14a86', cebollaHondo: '#5a1f4a',
  aceituna: '#4a2242',
  hierba: '#3f7a2c',
};
type P = readonly [number, number];
const va = (x: number, y: number, g: number, k = 1.4) => { const a = (g * Math.PI) / 180, c = Math.cos(a) * k, s = Math.sin(a) * k; return ([u, v]: P): [number, number] => [x + u * c - v * s, y + u * s + v * c]; };
const esquinas = (f: (p: P) => [number, number], pts: P[]) => curva(pts.map((p) => [...f(p), 1] as Nodo));

export const PLATO: Plato = {
  id: 'soltero-de-queso', nombre: 'Soltero de queso', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'soltero, soltero de queso, solterito, ensalada, queso fresco, habas, choclo, aceituna, rocoto, picantería, arequipa, comida, plato',
  dibujo: () => {
    const r = azar(49);
    // un montón parejo: cada pieza busca su lugar sin caer encima de otra
    const sitios: [number, number][] = [];
    const sitio = (lejos: number): [number, number] => {
      for (let i = 0; i < 400; i++) {
        const a = r(0, Math.PI * 2), d = 14.2 * Math.sqrt(r(0, 1)), x = Math.cos(a) * d, y = Math.sin(a) * d;
        if (sitios.every(([u, v]) => Math.hypot(u - x, v - y) > lejos)) { sitios.push([x, y]); return [x, y]; }
      }
      const a = r(0, Math.PI * 2), d = r(2, 13); return [Math.cos(a) * d, Math.sin(a) * d];
    };
    const tanda = (k: number, lejos: number) => Array.from({ length: k }, () => ({ p: sitio(lejos), g: r(0, 360) }));
    // primero lo grande, que reparte el plato
    const quesos = tanda(9, 4.8), aceitunas = tanda(5, 4.2), habas = tanda(12, 3.6), tomates = tanda(6, 3.4), rocotos = tanda(5, 3), cebollas = tanda(7, 3), choclos = tanda(16, 2.3), hojas = tanda(6, 2);
    const cubo = ({ p: [x, y], g }: { p: [number, number]; g: number }, s: number) => { const f = va(x, y, g % 90); return { lado: esquinas(f, [[-s, -s], [s, -s], [s + 0.55, -s + 0.7], [s + 0.55, s + 0.7], [-s + 0.55, s + 0.7], [-s, s]]), cara: esquinas(f, [[-s, -s], [s, -s], [s, s], [-s, s]]) }; };
    const qs = quesos.map((q) => cubo(q, 1.4));
    const ts = tomates.map((q) => cubo(q, 0.95));
    const haba = ({ p: [x, y], g }: { p: [number, number]; g: number }) => { const f = va(x, y, g); return curva([f([-1.5, 0]), f([-1, -1.05]), f([0.4, -1.15]), f([1.5, -0.5]), f([1.3, 0.6]), f([0.3, 0.7]), f([-0.2, 0.35]), f([-1, 0.9])]); };
    const capas: Layer[] = [
      ...loza(24, '#3e7a38'),
      pon('Aliño', C.quesoLado, curva([[-16.4, -3], [-13.6, -11.6], [-5, -16.8], [5, -16.4], [13.6, -11], [17, -1], [15.2, 9], [8.4, 15.8], [-2, 17.2], [-11.6, 13.4], [-16.6, 5]])),
      pon('Habas', C.haba, habas.map(haba), K(C.habaHondo)),
      pon('Habas, uña', C.habaHondo, habas.map(({ p: [x, y], g }) => { const f = va(x, y, g); return hoja(f([-1.35, 0.1]), f([-0.6, 0.45]), 0.22); })),
      pon('Choclo', C.choclo, choclos.map(({ p: [x, y], g }) => { const f = va(x, y, g); return curva([f([-0.7, -0.6]), f([0.7, -0.65]), f([0.75, 0.55]), f([0, 0.8]), f([-0.75, 0.55])]); }), K(C.chocloHondo, 0.25)),
      pon('Queso, costado', C.quesoLado, qs.map((q) => q.lado), K(C.quesoHondo)),
      pon('Queso fresco', C.queso, qs.map((q) => q.cara), K(C.quesoHondo)),
      pon('Tomate', C.tomate, ts.map((q) => q.lado), K(C.rojoHondo)),
      pon('Cebolla roja', C.cebolla, cebollas.map(({ p: [x, y], g }) => { const f = va(x, y, g); return curva([f([-1.7, 0.3]), f([-0.8, -0.65]), f([0.8, -0.65]), f([1.7, 0.3]), f([0.8, -0.05]), f([-0.8, -0.05])]); }), K(C.cebollaHondo)),
      pon('Rocoto', C.rocoto, rocotos.map(({ p: [x, y], g }) => { const f = va(x, y, g); return esquinas(f, [[-1.3, -0.45], [1.3, -0.5], [1.25, 0.45], [-1.3, 0.5]]); }), K(C.rojoHondo)),
      pon('Aceitunas', C.aceituna, aceitunas.map(({ p: [x, y], g }) => { const e = va(x, y, g); return curva([e([-1.6, 0]), e([-0.9, -1.1]), e([0.9, -1.1]), e([1.6, 0]), e([0.9, 1.1]), e([-0.9, 1.1])]); }), K('#26101f')),
      pon('Aceitunas, luz', C.cebolla, aceitunas.map(({ p: [x, y], g }) => { const e = va(x, y, g); return hoja(e([-1, -0.5]), e([0.6, -0.75]), 0.28, 0.05); })),
      pon('Huacatay', C.hierba, hojas.map(({ p: [x, y], g }) => { const f = va(x, y, g); return hoja(f([-1.3, 0]), f([1.3, 0]), 0.6) + hoja(f([-0.2, 0]), f([0.9, 1]), 0.35); }), K('#22461a', 0.2)),
    ];
    return capas;
  },
};
