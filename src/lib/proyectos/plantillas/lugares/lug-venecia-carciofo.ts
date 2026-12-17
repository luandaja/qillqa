// Venecia, flora: el carciofo violetto de Sant'Erasmo, la isla huerta de la laguna (Presidio Slow Food: alargado, espinoso, de brácteas
// «violetto cupo»; la castraura es el primer brote de arriba y se corta para que crezcan los demás). La cabeza va de frente, con
// cuatro hileras de brácteas (2, 3, 4 y 3), cada una de dos capas como el corte de una caña (violeta afuera, más clara adentro) y
// su espina; tallo y dos hojas partidas, gris verdosas, con el nervio de lattimo.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { forno, mueve, union, VETRO as V } from './_murrina';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const curva = (...n: Nodo[]) => contorno(n, false, 5), raya = (...n: Nodo[]) => contorno(n, true, 5);
/** Una bráctea de pie, de la base (0, 0) a la punta (0, -h). */
const bractea = (w: number, h: number, espina = 0): Pt[] => curva([0, 0.6, 1], [-w * 0.48, -h * 0.05], [-w * 0.52, -h * 0.5], [-w * 0.42, -h * 0.8], [-w * 0.2, -h * 0.97], ...(espina ? [[-0.3, -h, 1], [0, -h - espina, 1], [0.3, -h, 1]] as Nodo[] : [[0, -h, 1]] as Nodo[]), [w * 0.2, -h * 0.97], [w * 0.42, -h * 0.8], [w * 0.52, -h * 0.5], [w * 0.48, -h * 0.05]);
/** Media hoja partida en lóbulos, del tallo hacia afuera (`s` = 1 derecha, -1 izquierda). */
const hoja = (s: number): Pt[] => curva([0, 0, 1], [3, -2.6], [5.6, -3.6, 1], [6.2, -2.2], [8.6, -4.6, 1], [9.4, -2.8], [12.2, -5, 1], [12.6, -2.6], [15.6, -3.4, 1], [14.6, -0.8], [16.8, 0.4, 1], [13.8, 1], [12.8, 3, 1], [10.6, 1.8], [9, 3.8, 1], [7.4, 2.2], [5.4, 3.6, 1], [3.6, 1.8]).map(([x, y]): Pt => [x * s, y]);

export default enRedondo({ order: 3, id: 'lug-venecia-carciofo', name: 'Venecia, el carciofo violetto', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = forno(37);
    // tallo y hojas
    o.camisa('Tallo', V.oliva, V.notte, 0.4, curva([-1.6, 1, 1], [1.6, 1, 1], [1.9, 6.4], [1.4, 12.6, 1], [-1.4, 12.6, 1], [-1.2, 6.4]));
    for (const [s, x, y, g] of [[1, 1.2, 6.6, -14], [-1, -1.2, 7.8, 12]] as const) { const q = (f: readonly Pt[]) => mueve(f, x, y, g);
      o.camisa('Hojas', V.salvia, V.notte, 0.4, q(hoja(s))); o.filo('Nervio de las hojas', V.lattimo, 0.5, q(raya([0.6 * s, 0], [6 * s, -0.4], [11 * s, -0.3], [15 * s, 0.3]))); }
    // la cabeza, de la punta cerrada hacia abajo: cada hilera pisa la de arriba y va corrida medio paso; en la hilera, primero las
    // brácteas pares y encima las impares, que las pisan de los dos lados
    const FILAS: [y: number, n: number, paso: number, w: number, h: number][] = [[-11, 2, 3.8, 5, 7.2], [-7.6, 3, 4.3, 5.3, 7.4], [-4, 4, 4.1, 5.4, 7.4], [-0.4, 3, 4.6, 5.6, 6.8]];
    o.camisa('Punta cerrada', V.ametista, V.lattimo, 0.4, curva([-2.6, -10, 1], [-1.6, -16], [0, -18.6, 1], [1.6, -16], [2.6, -10, 1]));
    FILAS.forEach(([y, n, paso, w, h], j) => { for (const par of [0, 1]) for (let i = par; i < n; i += 2) { const t = i - (n - 1) / 2, q = (f: readonly Pt[]) => mueve(f, t * paso, y, t * (6 + j * 2));
      o.camisa(`Brácteas, hilera ${j + 1}`, V.ametista, V.lattimo, 0.4, q(bractea(w, h, 0.9))); o.pasta(`Brácteas, corazón ${j + 1}`, V.viola, q(mueve(bractea(w * 0.52, h * 0.58), 0, -h * 0.26))); } });
    // la base verde que abraza la cabeza
    o.camisa('Base', V.oliva, V.notte, 0.4, curva([-5.4, 1.2, 1], [-2.6, 2.8], [0, 3.2], [2.6, 2.8], [5.4, 1.2, 1], [3, 4.6], [0, 5.2], [-3, 4.6]));
    return { bg: bg({ a: V.giallo }), layers: [...o.capas(), ...union(), ...pie('Carciofo violetto', V.notte, { esquina: 'arriba-izquierda' })] };
  } }, { k: 0.9 });
