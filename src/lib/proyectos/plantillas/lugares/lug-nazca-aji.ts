// Nazca, gastronomía: ajíes y pallares como los pintaban los nasca en sus cuencos, en paneles separados por una raya, sobre engobe
// crema. El cáliz del ají en zigzag con su aire claro, las estrías a pincel, y el pallar partido en dos tierras con su ojo.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, capa, contorno, masa, poly, type Nodo } from './_dibujo';
import { ENGOBE as E, mover, pincel } from './_pampa';
import { letrasPincel } from './_letras';
import { pie } from './_pie';

const AJI: Nodo[] = [[-3.5, -5.2], [0, -6], [3.4, -5], [3.9, -1], [2.6, 3.4], [0.4, 7], [-2.6, 9.6, 1], [-1.9, 6], [-3, 2.4], [-4, -1.6]];
const CALIZ: Nodo[] = [[-3.9, -4.2], [-2.8, -6.6], [0, -7.5], [2.9, -6.5], [4, -3.8, 1], [2.4, -5, 1], [1.3, -2.6, 1], [0, -4.8, 1], [-1.4, -2.8, 1], [-2.6, -5, 1], [-4, -3.4, 1]];
const CABO: Nodo[] = [[0, -6.8], [0.1, -9], [1.2, -10.4], [2.8, -10.5]];
const PALLAR: Nodo[] = [[0.4, -6.3], [3.2, -3.6], [4.3, 0.4], [3.4, 4.2], [0.2, 6], [-3, 4.6], [-4, 1], [-3.4, -2.4], [-1.6, -5.2]];
const CORTE: Nodo[] = [[0.4, -6.3], [3.2, -3.6], [3.9, -1.4, 1], [0.6, -0.6, 1], [0.9, 2.2], [-0.6, 5.8, 1], [-3, 4.6], [-4, 1], [-3.4, -2.4], [-1.6, -5.2]];
const OJO: Nodo[] = [[-3.5, -2.2, 1], [-2.3, -1], [-1.9, 1], [-2.5, 2.8], [-3.5, 3.6, 1], [-4, 1]], HALO: Nodo[] = [[-3.25, -3, 1], [-1.6, -1.6], [-1, 1.1], [-1.9, 3.4], [-3.1, 4.4, 1], [-3.9, 1]];

const ajies: [number, number, string, string, number][] = [[-15.6, -9, E.naranja, E.guinda, 5], [0, -9.2, E.rojo, E.negro, -3], [15.6, -9, E.ocre, E.rojo, 4]];
const pallares: [number, number, string, string, number][] = [[-15.6, 10.2, E.gris, E.rojo, 3], [0, 10.2, E.ocre, E.guinda, -2], [15.6, 10.2, E.naranja, E.gris, 2]];

export default { order: 2, id: 'lug-nazca-aji', name: 'Nazca, ají y pallar', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const r = azar(77), m = (f: readonly Nodo[], [x, y, , , g]: readonly [number, number, string, string, number], s = 0.94) => mover(f, x, y, g, s);
    return { bg: bg({ a: E.crema }), layers: [
      capa('Motas del engobe', '#d9c79d', ...Array.from({ length: 150 }, () => { const x = r(-28, 28), y = r(-28, 28), s = r(0.06, 0.2); return poly([[x - s, y], [x, y - s], [x + s * 1.3, y + s * 0.2], [x, y + s * 0.8]]); })),
      // el filo del cuenco y la base
      capa('Filo negro', E.negro, poly([[-28, -28], [28, -28], [28, -22.2], [14, -22], [0, -22.3], [-14, -21.9], [-28, -22.1]])), capa('Banda roja', E.rojo, poly([[-28, -21.3], [-12, -21.1], [4, -21.4], [28, -21.1], [28, -20.3], [10, -20.5], [-9, -20.2], [-28, -20.5]])),
      capa('Base', E.rojo, poly([[-28, 18.2], [-10, 18.5], [8, 18.1], [28, 18.4], [28, 28], [-28, 28]])), capa('Filo de la base', E.negro, pincel([[-28.5, 18.2], [-10, 18.4], [8, 18.1], [28.5, 18.4]], 0.7, 4, false, 1)),
      capa('Rayas de panel', E.rojo, ...[[-7.8, -19, 0.6], [7.8, -19, 0.6], [-7.8, 2.8, 16.8], [7.8, 2.8, 16.8]].map(([x, a, b], i) => pincel([[x + 0.1, a], [x - 0.15, (a + b) / 2], [x + 0.1, b]], 0.75, 10 + i))),
      capa('Raya del medio', E.negro, pincel([[-28, 1.7], [-12, 1.5], [3, 1.8], [28, 1.6]], 0.5, 15, false, 1)),
      ...ajies.flatMap((a, i) => [
        capa(`Ají ${i + 1}`, a[2], poly(contorno(m(AJI, a)))),
        capa(`Ají ${i + 1}, estrías`, a[3], ...[[-1.9, -1.8, -0.9, 6], [0.2, -2.2, 0.1, 5.4], [2.2, -2, 1.5, 3.2]].map(([x, y, u, v], k) => pincel(m([[x, y], [x + 0.35, (y + v) / 2], [u, v]], a), 0.85, 20 + i * 5 + k, false, 0.15))),
        capa(`Ají ${i + 1}, aire`, E.hueso, pincel(m([[-4, -2.8, 1], [-2.6, -4.2, 1], [-1.4, -1.9, 1], [0, -3.9, 1], [1.3, -1.7, 1], [2.4, -4.2, 1], [4, -3, 1]], a), 0.7, 30 + i, false, 0.9)),
        capa(`Ají ${i + 1}, cáliz`, E.negro, masa(contorno(m(CALIZ, a))), pincel(m(CABO, a), 1.15, 33 + i, false, 0.8)),
        capa(`Ají ${i + 1}, contorno`, E.negro, pincel(m(AJI, a), 0.62, 36 + i, true)),
      ]),
      ...pallares.flatMap((p, i) => [
        capa(`Pallar ${i + 1}`, p[3], poly(contorno(m(PALLAR, p, 0.98)))), capa(`Pallar ${i + 1}, mitad`, p[2], poly(contorno(m(CORTE, p, 0.98)))),
        capa(`Pallar ${i + 1}, ojo`, E.hueso, poly(contorno(m(HALO, p, 0.98)))),
        capa(`Pallar ${i + 1}, pupila`, E.negro, poly(contorno(m(OJO, p, 0.98)))), capa(`Pallar ${i + 1}, contorno`, E.negro, pincel(m([[3.9, -1.4, 1], [0.6, -0.6, 1], [0.9, 2.2], [-0.6, 5.8]], p, 0.98), 0.5, 50 + i), pincel(m(PALLAR, p, 0.98), 0.66, 53 + i, true)),
      ]),
      letrasPincel('NAZCA', 0, 20.2, 3.3, 0.85, E.crema, 4.5),
    ...pie('Ají y pallar', E.crema, { cantonera: E.negro, entra: 2.6, corre: 2.6 }),
    ] }; } } satisfies Template;
