// Huaraz, fauna: el cóndor (Vultur gryphus), armado con las reglas de las aves de Chavín de Huántar. Del calco que usó la estampilla peruana de
// 1963: alas levantadas, con el brazo en cintas paralelas que terminan en serpiente, y las plumas rectas, parejas, puestas una sobre otra en dos filas; cabeza de perfil sobre
// el cuerpo de frente; la cola sale de una boca. De la cabeza de cóndor en piedra del Museo Nacional Chavín: bloque macizo, pico grueso que
// baja, ojo redondo con la pupila pegada arriba y la comisura que se dobla. De la pata en piedra del mismo museo: dedos en gancho y
// espolón. Los colores son los del macho: negro, franja blanca en el ala, collar blanco, cabeza gris parda y cresta carnosa.
import { bg, type Template } from '../../../botones/templates/kit';
import { aligera, capa, colmillo, disco, espejo, losa, masa, picado, PIEDRA as P, poly, pon, pupila, rotulo, trazo, trozo, type Nodo, type Pt } from './_chavin';
import { pie } from './_pie';

const FONDO = '#a8412d', PARDO = '#9a8a80', CARNE = '#6f5a55';
const par = (f: readonly Nodo[]): Nodo[][] => [[...f], espejo(f)];
const G = -16; // todas las plumas suben lo mismo
// raíz de cada pluma sobre el brazo y hasta dónde llega
const PLUMAS: [x: number, y: number, medio: number, l: number][] = [[6.4, 4.2, 7.6, 15.6], [6.4, 1.1, 7.6, 15.6], [6.4, -2, 7.6, 15.6], [8, -5.5, 6.4, 13.9], [11, -9.4, 4.6, 10.8], [14.4, -13.4, 2.6, 7.3]];
const BRAZO: Nodo[] = [[6.2, 5.6, 1], [6.2, -2.6], [7.8, -6.2], [12, -10.6], [16, -14.8], [18, -18]];
const SERPIENTE: Nodo[] = [[-1.5, 1.2, 1], [-1.75, -0.6], [-1.6, -2.4], [-0.9, -3.8], [0.9, -3.8], [1.6, -2.4], [1.75, -0.6], [1.5, 1.2, 1]];
const enAla = (f: readonly Nodo[]) => pon(f, 18.5, -18.2, 24);

// cabeza de perfil, hacia la izquierda
const CABEZA: Nodo[] = [[4.9, -7.4, 1], [5.1, -12], [4.9, -16], [3.4, -17.8], [-0.4, -18.2], [-3.8, -18], [-6.52, -17.4], [-8.45, -15.4], [-8.7, -12.4], [-7.7, -10.1, 1], [-7, -11.6], [-5.34, -11.9], [-4.2, -11.2], [-3.8, -9.6], [-3.8, -7.4, 1]];
const PICO: Nodo[] = [[-4.6, -17.95, 1], [-6.52, -17.45], [-8.48, -15.4], [-8.75, -12.4], [-7.7, -10.05, 1], [-7, -11.6], [-5.34, -11.95], [-4.6, -11.6, 1], [-4.2, -14.6]];
const CRESTA: Nodo[] = [[-6.52, -16.8, 1], [-6.97, -18.6], [-5.93, -20.6], [-3.6, -21.6], [-0.4, -21.2], [1.8, -19.6], [2, -17.6, 1], [-0.4, -18.3], [-3.8, -17.9]];
const RIZOS: Nodo[][] = [[[3.6, -16, 1], [6.4, -16.2], [8.6, -17], [9.6, -18.8], [8.8, -20.3], [7.3, -20.2], [6.9, -19]], [[4.4, -10.9, 1], [6.8, -11], [8.6, -11.8], [9.2, -13.2], [8.3, -14.2], [7.1, -13.8], [7.1, -12.9]]];
/** Las bandas del cuerpo: módulo de pluma en U dentro de U, y entre medio dos volutas que se miran. */
const MODULO = (x: number, y: number, a: number, h: number): Nodo[][] => [[[x - a, y, 1], [x - a, y + h - 0.5, 1], [x - a + 0.5, y + h, 1], [x + a - 0.5, y + h, 1], [x + a, y + h - 0.5, 1], [x + a, y, 1]], [[x, y, 1], [x, y + h - 0.85, 1]]];
const VOLUTA: Nodo[] = [[0.5, 0.5, 1], [0.5, -1.2], [1.7, -2.2], [3.3, -1.8], [3.8, -0.6], [3, 0.4], [2, 0], [2.3, -0.8]];
const LENGUA: Nodo[] = [[-1, 0, 1], [-1, 1.5], [0, 2.6], [1, 1.5], [1, 0, 1]];
const CUERPO: Nodo[] = [[-5, -7.6, 1], [5, -7.6, 1], [5, 5], [4.4, 7.4, 1], [-4.4, 7.4, 1], [-5, 5]];
const COLA: [number, number][] = [[-4.5, 12.4], [-2.25, 13.8], [0, 14.5], [2.25, 13.8], [4.5, 12.4]];
const LABIO: Nodo[] = [[4.5, 4.9], [5.2, 5.6], [5.2, 6.9], [4.2, 7.5], [2.6, 6.9], [1.2, 6.2], [0, 6.6], [-1.2, 6.2], [-2.6, 6.9], [-4.2, 7.5], [-5.2, 6.9], [-5.2, 5.6], [-4.5, 4.9]];
// la pata: muslo en banda, dos dedos en gancho hacia afuera y el espolón
const MUSLO: Nodo[] = [[6, 5.2, 1], [8.6, 5.6], [10.4, 6.8], [10.8, 9.2, 1]];
const DEDOS: Nodo[][] = [[[10.6, 9.2, 1], [13, 8.9], [15.6, 9], [17.2, 10.2]], [[10.6, 9.4, 1], [12, 10.6], [13.2, 11.6]], [[10.8, 9.4, 1], [9.4, 10.2], [8.6, 11.2]]];
/** Garra en gancho, como en la pata de piedra: sale del dedo, dobla y vuelve hacia adentro. */
const gancho = (x: number, y: number, g: number, m: 1 | -1, s = 1): Pt[] => losa(pon(([[-0.95, 0, 1], [0.95, 0, 1], [1.15, 1.4], [0.5, 2.8], [-0.9, 3.7, 1], [-0.5, 2.4], [-0.7, 1.1]] as Nodo[]).map(([u, v, e]): Nodo => e ? [u * m, v, 1] : [u * m, v]), x, y, g, s));
const GARRAS: Pt[][] = [gancho(17.2, 10, -26, 1), gancho(13.4, 11.2, -22, 1, 0.9), gancho(8.5, 11, 14, -1, 0.85)];
const dos = (g: readonly Pt[]) => [g, g.map(([x, y]): Pt => [-x, y])].map((q) => poly(q));

export default { order: 17, id: 'lug-huaraz-condor', name: 'Huaraz, el cóndor', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const pluma = (f: (m: number, l: number) => Nodo[]) => PLUMAS.flatMap(([x, y, m, l]) => par(pon(f(m, l), x, y, G)));
    const largas = pluma((_, l) => [[0, -1.28, 1], [l - 1.1, -1.28, 1], [l - 0.3, -1, 1], [l + 0.1, -0.4, 1], [l + 0.1, 0.3, 1], [l - 0.5, 1.05, 1], [l - 1.4, 1.28, 1], [0, 1.28, 1]]), cortas = pluma((m) => [[0, -1.28, 1], [m - 0.9, -1.28, 1], [m - 0.25, -0.95, 1], [m, -0.4, 1], [m, 0.4, 1], [m - 0.25, 0.95, 1], [m - 0.9, 1.28, 1], [0, 1.28, 1]]);
    const ojos = PLUMAS.flatMap(([x, y, , l]) => par(pon([[l - 2.5, -0.3]], x, y, G))).map(([[x, y]]) => [x, y]), brazos = par(BRAZO).map((b) => trozo(b)), cabezas = par(enAla(SERPIENTE)).map((s) => poly(losa(s)));
    const cuello = [-4, -2, 0, 2, 4].map((x) => poly(losa(pon(LENGUA, x, -8.3)))), bandas = [...[-3.7, -1.25, 1.25, 3.7].flatMap((x) => MODULO(x, -5.2, 0.85, 2)), ...par(VOLUTA.map(([x, y, e]): Nodo => e ? [x, y + 0.5, 1] : [x, y + 0.5])), ...[-3.7, -1.25, 1.25, 3.7].flatMap((x) => MODULO(x, 2, 0.85, 1.9))].map((l) => trozo(l));
    return { bg: bg({ a: FONDO }), layers: [...aligera([
      picado('Picado claro', '#bb5540', 3, 90), picado('Picado oscuro', '#8c3323', 9, 80),
      // las alas
      capa('Plumas largas', P.caliza, ...largas.map((p) => poly(losa(p)))), capa('Ojos de las plumas', P.granito, ...ojos.map(([x, y]) => disco(x, y, 0.56))), capa('Pupilas de las plumas', P.caliza, ...ojos.map(([x, y]) => disco(x, y - 0.22, 0.28))),
      trazo('Bocas de las plumas', P.granito, 0.34, ...pluma((_, l) => [[l - 0.1, 0.55, 1], [l - 2.2, 0.62], [l - 3.2, 0.5, 1]]).map((p) => trozo(p)), ...pluma((_, l) => [[l - 4.2, -1.05, 1], [l - 4.2, 1.05, 1]]).map((p) => trozo(p))),
      capa('Franja blanca del ala', P.granito, ...cortas.map((p) => poly(losa(p)))), trazo('Incisión de la franja', P.caliza, 0.34, ...pluma((m) => [[0, -0.5, 1], [m - 1.2, -0.5, 1], [m - 0.85, -0.2, 1], [m - 0.85, 0.2, 1], [m - 1.2, 0.5, 1], [0, 0.5, 1]]).map((p) => trozo(p))),
      trazo('Brazos, surco', FONDO, 4, ...brazos), trazo('Brazos', P.caliza, 3.2, ...brazos), capa('Serpientes del ala', P.caliza, ...cabezas),
      trazo('Cintas del brazo', P.granito, 0.36, ...brazos, ...par(enAla([[-1.4, -0.5, 1], [1.4, -0.5, 1]])).map((p) => trozo(p)), ...par(enAla([[0, -3.7, 1], [0, -2.7, 1]])).map((p) => trozo(p))),
      capa('Ojos de las serpientes', P.granito, ...par(enAla([[-0.75, -1.7], [0.75, -1.7]])).flat().map(([x, y]) => disco(x, y, 0.5))), capa('Pupilas de las serpientes', P.caliza, ...par(enAla([[-0.75, -1.95], [0.75, -1.95]])).flat().map(([x, y]) => disco(x, y, 0.24))),
      // patas
      trazo('Muslos', P.caliza, 3.2, ...par(MUSLO).map((m) => trozo(m))), trazo('Dedos', P.caliza, 1.9, ...DEDOS.flatMap(par).map((m) => trozo(m))), capa('Garras', P.granito, ...GARRAS.flatMap(dos)),
      trazo('Bandas de la pata', P.granito, 0.36, ...([[[9, 7.6, 1], [12.2, 7.2, 1]], [[9.1, 8.5, 1], [12.4, 8.1, 1]]] as Nodo[][]).flatMap(par).map((p) => trozo(p))),
      // cuerpo en bandas, y la cola que sale de la boca
      trazo('Cuerpo, surco', FONDO, 0.8, poly(losa(CUERPO))), capa('Cuerpo', P.caliza, poly(losa(CUERPO))), trazo('Bandas del cuerpo', P.granito, 0.36, ...bandas, 'M-5-2.5H5', 'M-5 1.4H5'),
      capa('Cola', P.caliza, ...COLA.map(([x, f]) => poly(losa([[x - 0.98, 6.4, 1], [x + 0.98, 6.4, 1], [x + 0.98, f - 1.2], [x, f], [x - 0.98, f - 1.2]])))), trazo('Incisión de la cola', P.granito, 0.34, ...COLA.map(([x, f]) => trozo([[x, 8.6, 1], [x, f - 1.6, 1]]))),
      trazo('Labio, filo', P.caliza, 2.1, trozo(LABIO)), trazo('Labio', P.granito, 1.25, trozo(LABIO)), capa('Colmillos', P.granito, masa(...[-1, 1].flatMap((m) => [colmillo(m * 3.1, 6.6, 1.15, 3.8, -m * 0.2), colmillo(m * 1.1, 6, 0.95, 2.4)]))),
      // cabeza
      trazo('Rizos de la nuca, filo', P.caliza, 2.1, ...RIZOS.map((r) => trozo(r))), trazo('Cabeza, filo', P.caliza, 0.9, poly(losa(CABEZA)), poly(losa(CRESTA))), trazo('Rizos de la nuca', PARDO, 1.2, ...RIZOS.map((r) => trozo(r))),
      capa('Cresta', CARNE, poly(losa(CRESTA))), capa('Cabeza', PARDO, poly(losa(CABEZA))), capa('Pico', P.granito, poly(losa(PICO))),
      trazo('Incisiones de la cabeza', P.caliza, 0.42, trozo([[-4.6, -17.6, 1], [-4.2, -14.6], [-4.6, -11.8, 1]]), trozo([[-7.71, -11.2], [-7.56, -12.8], [-6.38, -13.6], [-4.6, -13.3], [-2.6, -12.6], [-1.6, -11.9, 1], [-0.4, -12.6], [1, -12.4], [1.8, -11.4]]), trozo([[-6.08, -15.4], [-6.67, -15.6], [-6.52, -16.1], [-5.78, -16]]), trozo([[-5.64, -18.4], [-4.6, -19.8], [-2.4, -20.2], [0, -19.6]]), trozo([[-3, -10, 1], [0.6, -9.5], [4.8, -10, 1]])),
      capa('Ojo, filo', P.caliza, disco(0.4, -15, 2.25)), capa('Ojo', P.granito, disco(0.4, -15, 1.8)), capa('Pupila', P.caliza, pupila(0.4, -15, 1.8)),
      trazo('Collar, filo', P.caliza, 0.8, ...cuello), capa('Collar blanco', P.granito, ...cuello),
      ...rotulo('HUARAZ', 0, 18.1, 4.1, 1.5, P.granito, FONDO, 5.7),
    ]), ...pie('Cóndor andino', P.granito, { esquina: 'abajo-izquierda', corre: -6.2 })] }; } } satisfies Template;
