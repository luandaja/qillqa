// Venecia, gastronomía: sarde in saor. Sardinas fritas, sin cabeza, bajo cebolla blanca cocida despacio con vinagre, pasas y piñones
// (Gambero Rosso, Dissapore: el «saor» es el agridulce y servía para que el pescado durara; va con la fiesta del Redentor). Tres
// sardinas con su cola de dos lóbulos y el lomo más oscuro, nueve hebras de cebolla, seis pasas y siete piñones, en un plato de
// Murano con dieciséis millefiori en el ala.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { forno, mueve, union, VETRO as V } from './_murrina';
import { disco, hojita } from './_mate';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const curva = (...n: Nodo[]) => contorno(n, false, 5);
const CX = 0, CY = -5.2;
/** Una sardina frita, de la cola (0) al corte de la cabeza (15). */
const SARDINA = curva([0.2, 0, 1], [1.6, -0.55], [4.5, -1.35], [9, -1.85], [13.4, -1.75], [15.1, -1.3, 1], [15.4, 0], [15.1, 1.4, 1], [13.4, 1.8], [9, 1.7], [4.5, 1.15], [1.6, 0.5]);
const LOMO = curva([1.6, -0.3, 1], [4.5, -0.95], [9, -1.4], [13.4, -1.3], [14.9, -0.95, 1], [13.4, -0.35], [9, -0.25], [4.5, -0.1]);
const COLA = curva([0.6, 0, 1], [-1.2, -0.9], [-2.9, -2.4, 1], [-2.2, -0.6], [-2.5, 0], [-2.2, 0.6], [-2.9, 2.4, 1], [-1.2, 0.9]);

export default enRedondo({ order: 2, id: 'lug-venecia-saor', name: 'Venecia, sarde in saor', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = forno(23), r = o.r;
    // el plato: ala de lattimo con su hilera de millefiori, y el fondo hondo de vidrio paja
    o.camisa('Plato', V.lattimo, V.notte, 0.45, disco(CX, CY, 16.4, 64));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832; o.fiore('Millefiori del plato', CX + Math.cos(a) * 14.3, CY + Math.sin(a) * 14.3, 1.25, i % 2 ? { fondo: V.cobalto, petalo: V.lattimo, cuore: V.paglia } : { fondo: V.rubino, petalo: V.lattimo, cuore: V.paglia }, 5, (a * 180) / Math.PI); }
    o.camisa('Fondo del plato', V.paglia, V.notte, 0.3, disco(CX, CY, 12.4, 56));
    // tres sardinas en diagonal
    const S: [number, number, number][] = [[-9.6, -6.6, -18], [-8.4, -1.6, -14], [-7.4, 3.4, -20]];
    for (const [x, y, g] of S) { const q = (f: readonly Pt[]) => mueve(f, CX + x, CY + y, g, 1.02);
      o.camisa('Sardinas', V.ambra, V.rame, 0.35, q(SARDINA)).pasta('Lomos', V.rame, q(LOMO)).camisa('Colas', V.ambra, V.rame, 0.35, q(COLA)); }
    // la cebolla: hebras blancas, cocidas, que caen encima
    const H: [number, number, number, number, number][] = [[-6, -9.6, 5, -8, 1], [-1, -10.6, 7, -9.2, -0.9], [2.6, -6, 9.2, -3.2, 1.2], [-4.4, -4.6, 2.2, -2.8, -1], [-8.6, 0.6, -2.4, -1, 1], [0.8, -0.6, 6.4, 3.4, -1.1], [-5, 5.4, 1.2, 4.4, 1], [3.2, 4.2, 8.4, 7.2, 1], [-1.6, 8.6, 4.4, 9.8, -0.8]];
    o.camisa('Cebolla', V.lattimo, V.paglia, 0.3, ...H.map(([a, b, c, d, k]) => hojita([CX + a, CY + b], [CX + c, CY + d], 1.05, k, 0.5, 8)));
    // seis pasas y siete piñones
    o.camisa('Pasas', V.ametista, V.notte, 0.25, ...[[-3.2, -7.4], [5.4, -6.6], [-6.2, 2.4], [3.2, 1.2], [7.6, 1.6], [-1.8, 6.2]].map(([x, y]) => disco(CX + x, CY + y, r(0.85, 1.05), 9, r(0.7, 0.85))));
    o.camisa('Piñones', V.paglia, V.ambra, 0.22, ...[[0.4, -8.6, 30], [7.6, -4.6, -40], [-2.6, -1.4, 70], [4.8, -0.6, 10], [-3.6, 3, -30], [5.6, 5.4, 50], [0.6, 7.2, -60]].map(([x, y, g]) => mueve(disco(0, 0, 1.05, 10, 0.5), CX + x, CY + y, g)));
    return { bg: bg({ a: V.rubino }), layers: [...o.capas(), ...union(), ...pie('Sarde in saor', V.lattimo, { esquina: 'arriba-izquierda' })] };
  } }, { k: 0.92 });
