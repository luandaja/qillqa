// Nazca, gastronomía: ajíes y pallares como los pintaban los nasca en sus cuencos, en paneles separados por una raya, sobre engobe
// crema. El cáliz del ají en zigzag con su aire claro, las estrías a pincel, y el pallar partido en dos tierras con su ojo.
import { bg } from '../../../botones/templates/kit';
import { capa, contorno, masa, poly, type Nodo } from './_dibujo';
import { ENGOBE as E, motas, mover, pincel, union } from './_pampa';
import { aligera } from './_friso';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const AJI: Nodo[] = [[-3.5, -5.2], [0, -6], [3.4, -5], [3.9, -1], [2.6, 3.4], [0.4, 7], [-2.6, 9.6, 1], [-1.9, 6], [-3, 2.4], [-4, -1.6]];
const CALIZ: Nodo[] = [[-3.9, -4.2], [-2.8, -6.6], [0, -7.5], [2.9, -6.5], [4, -3.8, 1], [2.4, -5, 1], [1.3, -2.6, 1], [0, -4.8, 1], [-1.4, -2.8, 1], [-2.6, -5, 1], [-4, -3.4, 1]];
const CABO: Nodo[] = [[0, -6.8], [0.1, -9], [1.2, -10.4], [2.8, -10.5]];
const PALLAR: Nodo[] = [[0.4, -6.3], [3.2, -3.6], [4.3, 0.4], [3.4, 4.2], [0.2, 6], [-3, 4.6], [-4, 1], [-3.4, -2.4], [-1.6, -5.2]];
const CORTE: Nodo[] = [[0.4, -6.3], [3.2, -3.6], [3.9, -1.4, 1], [0.6, -0.6, 1], [0.9, 2.2], [-0.6, 5.8, 1], [-3, 4.6], [-4, 1], [-3.4, -2.4], [-1.6, -5.2]];
const OJO: Nodo[] = [[-3.5, -2.2, 1], [-2.3, -1], [-1.9, 1], [-2.5, 2.8], [-3.5, 3.6, 1], [-4, 1]], HALO: Nodo[] = [[-3.25, -3, 1], [-1.6, -1.6], [-1, 1.1], [-1.9, 3.4], [-3.1, 4.4, 1], [-3.9, 1]];

type Uno = readonly [x: number, y: number, tierra: string, otra: string, giro: number];
const ajies: Uno[] = [[-13, -11.2, E.naranja, E.guinda, 5], [0, -11.2, E.rojo, E.negro, -3], [13, -11.2, E.ocre, E.rojo, 4]], pallares: Uno[] = [[-13, 5.4, E.gris, E.rojo, 3], [0, 5.4, E.ocre, E.guinda, -2], [13, 5.4, E.naranja, E.gris, 2]];

export default enRedondo({ order: 2, id: 'lug-nazca-aji', name: 'Nazca, ají y pallar', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const a = (f: readonly Nodo[], [x, y, , , g]: Uno) => mover(f, x, y, g, 0.82), p = (f: readonly Nodo[], [x, y, , , g]: Uno) => mover(f, x, y, g, 0.84);
    return { bg: bg({ a: E.crema }), layers: aligera([motas(77, '#d9c79d'),
      capa('Rayas de panel', E.rojo, ...[[-6.5, -19, -3.8], [6.5, -19, -3.8], [-6.5, 0.8, 10.4], [6.5, 0.8, 10.4]].map(([x, t, b], i) => pincel([[x + 0.1, t], [x - 0.15, (t + b) / 2], [x + 0.1, b]], 0.75, 10 + i))),
      capa('Raya del medio', E.negro, pincel([[-18.4, -1.6], [-9, -1.8], [3, -1.5], [18.4, -1.7]], 0.5, 15, false, 0.6)),
      ...ajies.flatMap((q, i) => [capa(`Ají ${i + 1}`, q[2], poly(contorno(a(AJI, q)))),
        capa(`Ají ${i + 1}, estrías`, q[3], ...[[-1.9, -1.8, -0.9, 6], [0.2, -2.2, 0.1, 5.4], [2.2, -2, 1.5, 3.2]].map(([x, y, u, v], k) => pincel(a([[x, y], [x + 0.35, (y + v) / 2], [u, v]], q), 0.75, 20 + i * 5 + k, false, 0.15)))]),
      capa('Ajíes, aire', E.hueso, ...ajies.map((q, i) => pincel(a([[-4, -2.8, 1], [-2.6, -4.2, 1], [-1.4, -1.9, 1], [0, -3.9, 1], [1.3, -1.7, 1], [2.4, -4.2, 1], [4, -3, 1]], q), 0.65, 30 + i, false, 0.9))),
      capa('Ajíes, cáliz', E.negro, ...ajies.map((q, i) => masa(contorno(a(CALIZ, q))) + pincel(a(CABO, q), 1.05, 33 + i, false, 0.8))), capa('Ajíes, contorno', E.negro, ...ajies.map((q, i) => pincel(a(AJI, q), 0.6, 36 + i, true))),
      ...pallares.flatMap((q, i) => [capa(`Pallar ${i + 1}`, q[3], poly(contorno(p(PALLAR, q)))), capa(`Pallar ${i + 1}, mitad`, q[2], poly(contorno(p(CORTE, q))))]),
      capa('Pallares, ojo', E.hueso, ...pallares.map((q) => poly(contorno(p(HALO, q))))), capa('Pallares, pupila', E.negro, ...pallares.map((q) => poly(contorno(p(OJO, q))))),
      capa('Pallares, corte', E.negro, ...pallares.map((q, i) => pincel(p([[3.9, -1.4, 1], [0.6, -0.6, 1], [0.9, 2.2], [-0.6, 5.8]], q), 0.5, 50 + i))), capa('Pallares, contorno', E.negro, ...pallares.map((q, i) => pincel(p(PALLAR, q), 0.62, 53 + i, true))),
      ...union(), ...pie('Ají y pallar', E.negro, { corre: -1.5 }),
    ]) }; } });
