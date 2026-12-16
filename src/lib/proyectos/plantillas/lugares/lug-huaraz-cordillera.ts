// Huaraz, turismo: el Huascarán visto desde el otro lado del callejón. Adelante la Cordillera Negra, sin nieve; al medio el río Santa; atrás la
// Blanca. Es el mismo par de piedras con que se hizo el templo de Chavín, granito blanco y caliza negra. Las dos cumbres como se ven desde
// Yungay: la norte a la izquierda, chata; la sur a la derecha, redonda y con hombro largo; y la Garganta entre las dos. La montaña se
// arma con cintas que repiten su perfil, y los glaciares bajan como colmillos que pisan el labio.
import { bg, type Template } from '../../../botones/templates/kit';
import { aligera, capa, losa, masa, MINERAL as Q, picado, PIEDRA as P, poly, punto, rotulo, trazo, trozo, type Nodo, type Pt } from './_chavin';
import { contorno } from './_dibujo';
import { pie } from './_pie';

// el cielo de la esquina queda libre para decir qué es
const bajo = (y: number) => -2.4 + (y + 2.4) * 0.84;
const PERFIL: Nodo[] = ([[-29, -2.4], [-25.4, -5.4], [-22, -10], [-18.8, -16.2], [-15.8, -19.9, 1], [-9, -21, 1], [-6, -17], [-3, -13.2], [0.4, -12.6], [3.6, -15.4], [7.2, -18.8], [10.8, -19.8], [14.4, -18], [18, -14], [22, -10.4], [25.6, -7.4], [29, -5.6]] as Nodo[]).map((p) => punto(p, (x, y) => [x, bajo(y)]));
/** El perfil repetido más abajo: se achica hacia cada cumbre y la Garganta se va cerrando. */
const baja = (d: number, k = 0): Nodo[] => PERFIL.map((p) => punto(p, (x, y) => [x + (x < -1 ? -12.4 - x : 10.8 - x) * k, y + d]));
const cierra = (p: readonly Nodo[], y: number): Pt[] => [...contorno(p, true, 10), [p[p.length - 1][0], y], [p[0][0], y]];
const NIEVE = baja(5.2), LABIO = losa(NIEVE, 8), alto = (x: number) => { const i = LABIO.findIndex(([a], j) => j > 0 && LABIO[j - 1][0] <= x && a > x); const [a, b] = LABIO[i - 1], [u, v] = LABIO[i]; return b + ((v - b) * (x - a)) / (u - a); };
/** Glaciar: colmillo que nace del borde de la nieve. */
const colmillos = ([[-19, 2.4, 4.5], [-15, 2.6, 5], [-10.6, 2.8, 4.7], [-6.4, 2.4, 5.7], [-2.4, 2.2, 3.7], [2.4, 2.4, 4.5], [6.6, 2.8, 5.2], [11.2, 2.8, 4.9], [15.6, 2.6, 2.9], [19.8, 2.4, 4.4]] as const).map(([x, w, l]): Nodo[] => { const a = x - w / 2, b = x + w / 2, c = x < -1 ? (x + 12.4) * 0.1 : (x - 10.8) * 0.1, y = alto(x); return [[a, alto(a) - 1.6, 1], [b, alto(b) - 1.6, 1], [x + w * 0.3 + c * 0.5, y + l * 0.5], [x + c, y + l, 1], [x - w * 0.3 + c * 0.5, y + l * 0.5]]; });
const PIE: Nodo[] = [[-29, 1.6], [-22, 0.2], [-15, 0.9], [-7, -0.2], [1, 0.8], [9, 0.3], [17, 0.9], [24, 0.1], [29, 1.2]];
const RIO: Nodo[] = [[-30, 5.6], [-21, 4.4], [-12, 5.4], [-3, 7], [6, 6.6], [14, 4.8], [22, 4.4], [30, 5.8]];
const NEGRA: Nodo[] = [[-29, 9.4], [-24, 8.2], [-19, 5.2, 1], [-14.6, 8.4], [-10, 10.8], [-5.6, 10.2], [-1, 7.2, 1], [3.6, 9.8], [8, 11.2], [12.4, 9.2], [17.4, 5.6, 1], [21.6, 8], [29, 10.4]];
// donde la nieve baja a la Garganta, una cinta de cada cumbre se enrosca
const GARGANTA = [trozo(baja(1.5), 10), ...([[[-8.4, -14.6, 1], [-6, -11.7], [-4, -9.1], [-2.5, -7.7], [-1.1, -7.6], [-0.8, -8.3], [-1.6, -8.5]], [[9, -14, 1], [6.2, -12.4], [4, -9.9], [2.8, -7.9], [1.5, -7.6], [1.2, -8.3], [2, -8.5]]] as Nodo[][]).map((p) => trozo(p))];
// un ojo al pie de cada cumbre, con su ceja enroscada hacia afuera: los glaciares son los colmillos
const OJOS: [number, number, 1 | -1][] = [[-12, -2.9, -1], [10.8, -3, 1]];
const ojo = (x: number, y: number, k: number) => poly(losa(([[-2.9, -0.2], [-1.9, -1.7], [1.9, -1.7], [2.9, -0.2], [2, 1.5], [-2, 1.5]] as Nodo[]).map(([u, v]): Nodo => [x + u * k, y + v * k])));
const ceja = (x: number, y: number, m: number) => trozo(([[-3.9, 1.8], [-4.2, -0.6], [-2.8, -2.9], [0.4, -3.4], [3.6, -2.9], [5.4, -1.2], [5.5, 0.7], [4.4, 1.3], [3.9, 0.4], [4.5, -0.2]] as Nodo[]).map(([u, v]): Nodo => [x + u * m, y + v]));
const rombo = (x: number, y: number, g: number) => poly(losa([[-1.5, 0, 1], [0, -0.75, 1], [1.5, 0, 1], [0, 0.75, 1]].map(([u, v]): Nodo => [x + u * Math.cos(g) - v * Math.sin(g), y + u * Math.sin(g) + v * Math.cos(g), 1]), 2));
const corre = (p: readonly Nodo[], d: number): Nodo[] => p.map((q) => punto(q, (x, y) => [x, y + d]));

export default { order: 17, id: 'lug-huaraz-cordillera', name: 'Huaraz, el Huascarán entre dos cordilleras', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: Q.crisocola }), layers: [...aligera([
    picado('Picado del cielo', '#2a7f96', 5, 120, (_, y) => y < -6),
    trazo('Nieve, filo', P.caliza, 1.1, poly(cierra(PERFIL, 6))), capa('Roca', P.pizarra, poly(cierra(NIEVE, 6))),
    trazo('Cintas de la roca', P.caliza, 0.6, ...OJOS.map((o) => ceja(...o))), trazo('Labio de la nieve', P.caliza, 1, trozo(NIEVE, 8)),
    trazo('Glaciares, filo', P.caliza, 0.9, ...colmillos.map((c) => poly(losa(c, 4)))), capa('Nieve y glaciares', P.granito, masa([...contorno(PERFIL, true, 10), ...contorno(NIEVE, true, 10).reverse()], ...colmillos.map((c) => losa(c, 4)))),
    trazo('Cintas de la nieve', P.caliza, 0.42, ...GARGANTA),
    capa('Ojos de la montaña, filo', P.caliza, ...OJOS.map(([x, y]) => ojo(x, y, 1.18))), capa('Ojos de la montaña', P.granito, ...OJOS.map(([x, y]) => ojo(x, y, 0.95))),
    capa('Pupilas', P.caliza, ...OJOS.map(([x, y]) => poly(losa([[x - 1.2, y - 1.7, 1], [x + 1.2, y - 1.7, 1], [x + 1.15, y - 0.3], [x, y + 0.6], [x - 1.15, y - 0.3]])))),
    // el callejón: chacras en cintas y el río, que es una sola cinta con su corriente
    trazo('Callejón, filo', P.caliza, 1.1, trozo(PIE)), capa('Callejón', Q.malaquitaClara, poly(cierra(PIE, 16))), trazo('Chacras', Q.malaquita, 0.5, trozo(corre(PIE, 1.5)), trozo(corre(PIE, 2.9))),
    trazo('Río Santa, filo', P.caliza, 4.2, trozo(RIO)), trazo('Río Santa', Q.crisocolaClara, 3.1, trozo(RIO)), trazo('Corriente', Q.crisocola, 0.4, trozo(RIO)), capa('Marcas del río', P.granito, rombo(-12.6, 5.35, 0.2), rombo(-25, 4.9, -0.1), rombo(6.6, 6.5, -0.15), rombo(25, 4.7, 0.1)),
    // la Negra, adelante
    trazo('Cordillera Negra, filo', P.granito, 0.9, trozo(NEGRA)), capa('Cordillera Negra', P.caliza, poly(cierra(NEGRA, 28))), trazo('Cintas de la Negra', P.gris, 0.42, trozo(corre(NEGRA, 1.7))), trazo('Cintas de la Negra, abajo', P.pizarra, 0.6, trozo(corre(NEGRA, 3.4))),
    picado('Picado de la Negra', '#39454d', 8, 60, (_, y) => y > 17),
    ...rotulo('HUARAZ', 0, 18.1, 4.1, 1.5, P.granito, P.caliza, 5.7),
  ]), ...pie('Nevado Huascarán', P.granito, { corre: 1.6, entra: 2.7 })] }) } satisfies Template;
