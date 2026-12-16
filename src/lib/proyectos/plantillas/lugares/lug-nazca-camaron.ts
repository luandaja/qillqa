// Nazca, fauna: el camarón de río, tal como lo pintaron en una botella nasca temprana: dos ojos redondos, tenazas, bigotes rojos que
// salen del pico, cola en gajos con la panza clara y rayada, y abanico al final. Dos que se persiguen.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Layer } from '../../../botones/model';
import { azar, capa, contorno, poly, type Nodo } from './_dibujo';
import { ENGOBE as E, mover, pincel } from './_pampa';
import { letrasPincel } from './_letras';
import { pie } from './_pie';

// dibujo propio en un cuadro de ~40 × 34, mirando a la izquierda
const CABEZA: Nodo[] = [[-9.6, 0.2, 1], [-6.6, -3.4], [-3.4, -5.6], [1.4, -7.2, 1], [2.6, -3], [2.6, 1], [1.6, 5, 1], [-2.2, 5], [-5.6, 3.4]];
const COLA: Nodo[] = [[1.4, -7.2, 1], [6, -8.6], [10.6, -7.6], [14.2, -4.4], [16, 0.4], [15.8, 5.6], [13.6, 10.4, 1], [10.4, 9, 1], [11.4, 5], [10.6, 1.6], [8, -0.2], [5, 1], [1.6, 5, 1], [2.6, 1], [2.6, -3]];
const PANZA: Nodo[] = [[1.6, 5, 1], [5, 1], [8, -0.2], [10.6, 1.6], [11.4, 5], [10.4, 9, 1], [9.2, 8.6, 1], [9.6, 5.2], [8.8, 3], [7.4, 2.2], [5.6, 3.2], [3, 6.4, 1]];
const GAJOS: [number, number, number, number][] = [[5, -8.4, 4.4, 1.2], [8.2, -8.4, 6.6, 0], [11.2, -7.2, 8.8, 0.1], [13.6, -5, 10.2, 1.2], [15.2, -2, 11, 2.8], [16, 1.6, 11.3, 4.6], [15.9, 5.2, 11, 6.8]];
const ABANICO: Nodo[][] = [[[10.6, 8.8, 1], [8, 10.4], [6.6, 13.4], [8.4, 15], [11, 13.4], [12, 9.8, 1]], [[11.2, 9.4, 1], [10.2, 13], [11.2, 16.6], [13.8, 16.2], [14.2, 12.6], [13, 10.2, 1]], [[12.6, 10, 1], [14.6, 11.6], [17.6, 14.4], [18.8, 12.2], [17, 9.4], [13.8, 9.2, 1]]];
const TENAZA: Nodo[][] = [
  [[-4.4, -5, 1], [-6.6, -7.6], [-10.4, -8.6], [-14, -6.8], [-16, -3.4], [-15.2, -0.4], [-13.6, -1.6, 1], [-13.4, -4, 1], [-12.6, -3.2], [-11.2, -1, 1], [-10, -2.6], [-10.2, -5.2], [-8, -5.2], [-6.2, -3.6, 1]],
  [[-5.4, 3.6, 1], [-6.6, 6.4], [-9.4, 8.4], [-12.2, 8], [-13, 5.8], [-15.4, 6.4], [-16.2, 8.2], [-14.2, 8.8, 1], [-15.6, 10.2, 1], [-13, 11.8], [-8.6, 11.6], [-4.6, 8.8], [-3, 5, 1]]];
const PATAS: Nodo[][] = [[[0.2, -6.9], [-0.8, -10.4], [-3.8, -12.4], [-8, -12]], [[2.2, -7.4], [2, -11.6], [-1.2, -14.8], [-6, -15]], [[-0.4, 5], [-0.2, 8.6], [-2.4, 12], [-5.6, 13.2]], [[1.4, 5.2], [2.4, 9.4], [0.6, 13.4], [-2.6, 15.6]], [[3, 4.6], [5, 8.4], [4.2, 12.4], [1.6, 15.8]]];

const camaron = (k: string, x: number, y: number, g: number, s: number, piel: string, oscuro: string, sem: number): Layer[] => {
  const m = (f: readonly Nodo[]) => mover(f, x, y, g, s), L = (f: readonly Nodo[], w: number, i: number, cerrada = false, punta = 0.4) => pincel(m(f), w, sem + i, cerrada, punta);
  const ojo = (u: number, v: number, t: number): Nodo[] => Array.from({ length: 10 }, (_, i): Nodo => [u + Math.cos(i * 0.628) * t, v + Math.sin(i * 0.628) * t]);
  return [
    capa(`${k}, bigotes`, E.rojo, ...[[-20, -2.4], [-20.6, 0.2], [-20.2, 2.8], [-18.8, 5]].map(([a, b], i) => L([[-9.2, 0.1 + i * 0.15], [(a - 9) / 2, b * 0.4 + 0.2], [a, b]], 0.42, i, false, 0.5))),
    capa(`${k}, patas`, E.negro, ...PATAS.map((p, i) => L(p, 1.7, 5 + i, false, 0.3))), capa(`${k}, patas, color`, piel, ...PATAS.map((p, i) => L(p, 0.75, 5 + i, false, 0.2))),
    capa(`${k}, cuerpo`, piel, ...[COLA, CABEZA, ...TENAZA, ABANICO[0], ABANICO[2]].map((f) => poly(contorno(m(f))))),
    capa(`${k}, sombra de tierra`, oscuro, poly(contorno(m(ABANICO[1]))), poly(contorno(m([[-9.6, 0.2, 1], [-5.6, 3.4], [-2.2, 5], [1.6, 5, 1], [2.6, 1, 1], [-3, 0.4]])))),
    capa(`${k}, panza`, E.hueso, poly(contorno(m(PANZA)))),
    capa(`${k}, contorno`, E.negro, L(COLA, 0.6, 11, true), L(CABEZA, 0.62, 12, true), ...TENAZA.map((t, i) => L(t, 0.58, 13 + i, true)), ...ABANICO.map((t, i) => L(t, 0.52, 16 + i, true))),
    capa(`${k}, gajos`, E.negro, ...GAJOS.map(([a, b, c, d], i) => L([[a, b], [(a + c) / 2 + 0.5, (b + d) / 2 - 0.1], [c, d]], 0.5, 20 + i, false, 0.7)), L([[2.4, 5.4, 1], [5, 1.4], [8, 0.2], [10.4, 1.8], [11.2, 5], [10.2, 9]], 0.42, 30), ...[[3.4, 3.2, 4.4, 4.6], [5, 1.6, 5.8, 3], [6.8, 0.6, 7, 2.2], [8.8, 0.6, 8.4, 2.6], [10.4, 2.2, 9.2, 3.8], [11.1, 4.6, 9.6, 5.2], [10.9, 7, 9.5, 7]].map(([a, b, c, d], i) => L([[a, b], [(a + c) / 2, (b + d) / 2], [c, d]], 0.45, 32 + i, false, 0.7)), ...[[8.6, 12, 11, 10], [11.8, 14.6, 12.2, 10.6], [16.4, 12, 13.6, 10]].map(([a, b, c, d], i) => L([[a, b], [(a + c) / 2, (b + d) / 2], [c, d]], 0.36, 40 + i))),
    capa(`${k}, ojos`, E.hueso, ...[[-4.2, -2.3], [-3.2, 2.1]].map(([a, b]) => poly(contorno(m(ojo(a, b, 1.75)))))),
    capa(`${k}, mirada`, E.negro, ...[[-4.2, -2.3], [-3.2, 2.1]].flatMap(([a, b], i) => [L(ojo(a, b, 1.75), 0.5, 50 + i, true), poly(contorno(m(ojo(a, b, 0.68))))]), L([[-9.6, 0.2], [-5.6, -0.1], [2.4, -1]], 0.42, 53)),
  ]; };

export default { order: 2, id: 'lug-nazca-camaron', name: 'Nazca, el camarón de río', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const r = azar(31); return { bg: bg({ a: E.crema }), layers: [
    capa('Motas del engobe', '#d9c79d', ...Array.from({ length: 150 }, () => { const x = r(-28, 28), y = r(-28, 28), s = r(0.06, 0.2); return poly([[x - s, y], [x, y - s], [x + s * 1.3, y + s * 0.2], [x, y + s * 0.8]]); })),
    capa('Filo negro', E.negro, poly([[-28, -28], [28, -28], [28, -22.6], [14, -22.4], [0, -22.7], [-14, -22.3], [-28, -22.5]])),
    ...camaron('Camarón', -1.6, -3.4, 0, 1.06, E.naranja, E.rojo, 100),
    capa('Base', E.guinda, poly([[-28, 17.4], [-10, 17.7], [8, 17.3], [28, 17.6], [28, 28], [-28, 28]])), capa('Filo de la base', E.negro, pincel([[-28.5, 17.4], [-10, 17.6], [8, 17.3], [28.5, 17.6]], 0.7, 4, false, 1)),
    letrasPincel('NAZCA', 0, 19.4, 3.6, 0.9, E.crema, 4.8),
    ...pie('Camarón de río', E.crema, { esquina: 'arriba-derecha', cantonera: E.negro }),
  ] }; } } satisfies Template;
