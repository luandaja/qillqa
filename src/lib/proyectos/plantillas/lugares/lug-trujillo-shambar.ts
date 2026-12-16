// Trujillo, gastronomía: el shámbar de los lunes. El plato se ve como los moche pintaban la comida: la vasija de perfil y encima, apilado y
// entero, lo que lleva adentro. Trigo, garbanzo, haba, arveja, frejol, el jamón con su cuero y su hueso, y el ají mochero. El vapor sale en
// los mismos rizos negros que rodean a la divinidad de Huaca de la Luna, y la vasija lleva la ola escalonada.
import { bg } from '../../../botones/templates/kit';
import type { Layer } from '../../../botones/model';
import { capa, masa, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { aligera, barro, caja, encoge, esquinas, gasto, linea, llano, MURAL as M, placa, ronda, T, union } from './_friso';
import { enRedondo } from './_redondo';

type Grano = [x: number, y: number, giro: number];
const en = (f: readonly Nodo[], [x, y, g]: Grano, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u, v, e]): Nodo => e ? [x + u * c - v * q, y + u * q + v * c, 1] : [x + u * c - v * q, y + u * q + v * c]); };
// cada menestra con lo que la distingue
const GARBANZO: Nodo[] = [[0.2, -2.9, 1], [1.4, -2], [2.5, -0.8], [2.4, 1.2], [0.9, 2.1], [-0.2, 1.8], [-1.3, 2.1], [-2.5, 1], [-2.4, -1], [-1, -2]];
const HABA: Nodo[] = [[-2.9, -1], [-1.2, -2.2], [1.4, -2], [3.2, -0.6], [3.2, 1.3], [1.6, 2], [0.2, 1.3], [-1.4, 1.7], [-3, 1]];
const FREJOL: Nodo[] = [[-2.7, -0.2], [-1.5, -1.6], [0.8, -1.8], [2.6, -0.6], [2.6, 1], [1.3, 1.5], [0, 0.7], [-1.2, 1.3], [-2.4, 1.1]];
const TRIGO: Nodo[] = [[-1.9, 0], [-0.8, -0.95], [0.8, -0.95], [1.9, 0], [0.8, 0.95], [-0.8, 0.95]];
const garbanzos: Grano[] = [[-11.6, -0.6, -14], [2.6, -3.2, 6], [12.2, -0.4, 12]];
const habas: Grano[] = [[-5.4, -1.6, -12], [7.7, -4.9, 10]], frejoles: Grano[] = [[-9.6, -5, -24], [7.4, -0.4, 8], [-1.2, 0.6, 4]];
const arvejas: Pt[] = [[-13.4, -4.6], [3.8, 0.8], [12.4, -4.6], [-8.2, 1.2], [15.4, -1.9]];
const trigos: Grano[] = [[-14.9, -1.4, 60], [-1.2, -3.9, -60], [-5.7, -5.4, 30], [-15.6, 1.6, 0], [10.2, 1.7, 10], [-4.6, 1.9, -10], [15.4, 0.8, -60]];
// la tajada de jamón: carne, grasa, cuero y hueso
const JAMON: Nodo[] = [[-8.8, -6.6, 1], [-9.4, -11], [-6.6, -15.4], [-1.6, -17.2], [2.8, -15.4], [4.6, -11], [3.2, -6, 1], [-2, -4.4]];
const AJI: Nodo[] = [[9.8, -13.8], [11.4, -14.6], [13.2, -13.6], [13.8, -11], [12.8, -8], [11, -5], [9.6, -3.6, 1], [9.6, -6], [9.2, -9], [8.9, -12]];
const VASIJA: Nodo[] = [[-18.2, 2.6, 1], [18.2, 2.6, 1], [16.6, 7], [12.6, 11.6], [8, 14, 1], [-8, 14, 1], [-12.6, 11.6], [-16.6, 7]];
/** Rizo de vapor: nace ancho en el plato y se enrosca, como los de la divinidad. */
const vapor = (x: number, y: number, s: number, g: 1 | -1): Nodo[] => ([[-1.2, 6], [0.8, 3.6], [0.7, 0.8], [-0.4, -1.4], [0.2, -3.8], [2.4, -4.6], [4.1, -3.2], [3.6, -1.4], [2.2, -1.5], [2.3, -2.7]] as Nodo[]).map(([u, v]): Nodo => [x + u * s * g, y + v * s]);
/** Grada con voluta: la pareja que se repite en la banda. */
const grada = (x: number, y: number, s: number): Pt[][] => [caja(x, y, s, s * 4), caja(x + s, y + s * 1.33, s, s * 2.67), caja(x + 2 * s, y + s * 2.67, s, s * 1.33)];
const voluta = (x: number, y: number, s: number) => linea([[x + 5 * s, y + 4 * s, 1], [x + 5.1 * s, y + 1.4 * s], [x + 4 * s, y + 0.5 * s], [x + 2.9 * s, y + 1.2 * s], [x + 3.4 * s, y + 2.2 * s], [x + 4 * s, y + 1.8 * s]]);

export default enRedondo({ order: 9, id: 'lug-trujillo-shambar', name: 'Trujillo, el shámbar', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const g = (f: readonly Nodo[], l: readonly Grano[], sem: number, s = 1) => l.map((p, i) => barro(en(f, p, s), sem + i, 0.03, 4));
    return { bg: bg({ a: M.gris }), layers: [...aligera([
    // las esquinas de la red del muro y el altar donde se apoya
    capa('Esquinas, sombra', '#5f7379', ...esquinas(26)), capa('Filetes', M.blanco, ...esquinas(27), poly([[-15.8, 12.6], [-15.8, 10.6], [-9.6, 10.6], [-9.6, 8.9], [9.6, 8.9], [9.6, 10.6], [15.8, 10.6], [15.8, 12.6]])),
    capa('Esquinas y altar', M.negro, ...esquinas(28.2), poly([[-15, 12.6], [-15, 11.4], [-8.8, 11.4], [-8.8, 9.7], [8.8, 9.7], [8.8, 11.4], [15, 11.4], [15, 12.6]])),
  ]), ...encoge([
    trazo('Vapor', M.negro, 1.25, linea(vapor(-11.6, -10.8, 1, -1), 6), linea(vapor(16.2, -9.8, 0.95, 1), 6)), trazo('Vapor, filo', M.blanco, 0.34, linea(vapor(-11.6, -10.8, 1, -1), 6), linea(vapor(16.2, -9.8, 0.95, 1), 6)),
    // lo que lleva la sopa, apilado
    capa('Caldo', '#c9862a', poly(barro([[-17, 3, 1], [-16.4, -2], [-12, -6], [-4, -7], [6, -8], [13, -6.4], [16.8, -2], [17, 3, 1]], 4))),
    ...placa('Jamón', [barro(JAMON, 12)], 0.5, T.rojo),
    trazo('Cuero', '#f0c98a', 1.1, linea([[-8.1, -7.3], [-8.5, -10.9], [-5.9, -14.5], [-1.4, -16.1], [2.5, -14.3]])), trazo('Vetas', M.hondo, 0.44, linea([[-6.4, -8.6], [-6.6, -11], [-5, -13.2]]), linea([[1.4, -13], [2.6, -10.4], [2, -7.6]])),
    { ...capa('Hueso', M.blanco, poly(ronda(-2.2, -11.4, 1.85, 1.65, 24))), stroke: 0.5, strokeColor: M.negro } as Layer, capa('Tuétano', M.rojo, poly(ronda(-2.2, -11.4, 0.7, 0.6))),
    ...placa('Ají mochero', [barro(AJI, 13, 0.03)], 0.4, T.ocre), capa('Cabo del ají', M.negro, masa(barro([[9.2, -13, 1], [10, -14.4], [11.4, -15], [12.2, -17.4, 1], [13.2, -17, 1], [12.6, -14.8], [13.8, -13, 1], [12.4, -13.6, 1], [11.4, -12.6, 1], [10.4, -13.5, 1]], 14, 0.02, 3))), trazo('Pliegues del ají', '#9c6a18', 0.4, ...([[[10.6, -11.6], [10.7, -9], [10.4, -6.4]], [[12.4, -11.4], [12.2, -9.4]]] as Nodo[][]).map((l) => linea(l))),
    ...placa('Trigo', g(TRIGO, trigos, 40), 0.25, llano(T.barro)),
    ...placa('Arvejas', arvejas.map(([x, y]) => ronda(x, y, 1.75)), 0.3, llano(T.medio)), ...placa('Frejoles', g(FREJOL, frejoles, 50), 0.3, llano(T.rojo)),
    ...placa('Habas', g(HABA, habas, 60), 0.3, llano(T.blanco)), ...placa('Garbanzos', g(GARBANZO, garbanzos, 70), 0.3, llano(T.ocre)),
    trazo('Señas de las menestras', M.negro, 0.42, ...garbanzos.map((p) => linea(en([[-0.2, 1.6], [-0.5, 0.2], [0.1, -1.2]], p))), ...habas.map((p) => linea(en([[-2.7, -0.6], [-2.9, 0.4]], p))), ...trigos.map((p) => linea(en([[-1.1, 0], [1.1, 0]], p)))), capa('Ojo del frejol', M.blanco, ...frejoles.map((p) => poly(ronda(p[0] + 0.1, p[1] + 0.1, 0.45, 0.35, 8)))),
    // la vasija
    ...placa('Vasija', [barro(VASIJA, 20, 0.03)], 0.7, { ...T.rojo, luz: M.rojo }), capa('Banda de la vasija', M.blanco, poly([[-17.2, 5.2], [17.2, 5.2], [14, 10.2], [-14, 10.2]])),
    capa('Gradas', M.negro, poly(caja(-17.1, 4.95, 34.2, 0.5)), poly(caja(-14, 9.95, 28, 0.5)), ...[-13.4, -6.6, 0.2, 7].flatMap((x) => grada(x, 5.9, 1.06).map(poly))), trazo('Volutas', M.rojo, 0.8, ...[-13.4, -6.6, 0.2, 7].map((x) => voluta(x + 0.4, 5.8, 0.98))),
    ...placa('Borde', [barro([[-19.2, 1.6, 1], [19.2, 1.6, 1], [18.8, 3.8, 1], [-18.8, 3.8, 1]], 21, 0.04)], 0.4, { ...T.ocre, canto: M.negro }),
    ], 0.86, 0, -3), ...aligera([gasto(21, 30, (x, y) => y < 8 && (y < -18 || Math.abs(x) > 17.5) && !(x < -8 && y < -10)),
  ]), ...union(), ...pie('Shámbar', M.blanco)] }; } }, { sin: /^(Filetes|Esquinas)/, dy: 1 });
