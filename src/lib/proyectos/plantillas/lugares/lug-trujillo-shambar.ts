// Trujillo, gastronomía: el shámbar de los lunes. El plato se ve como los moche pintaban la comida: la vasija de perfil y encima, apilado y
// entero, lo que lleva adentro. Trigo, garbanzo, haba, arveja, frejol, el jamón con su cuero y su hueso, y el ají mochero. El vapor sale en
// los mismos rizos negros que rodean a la divinidad de Huaca de la Luna, y la vasija lleva la ola escalonada.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Layer } from '../../../botones/model';
import { capa, masa, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { aligera, barro, caja, gasto, linea, MURAL as M, placa, ronda, rotulo } from './_friso';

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
const esquina = (k: number) => [-1, 1].map((s) => poly([[s * 30, -30], [s * (30 - k), -30], [s * 30, -30 + k / 1.16]]));

export default { order: 9, id: 'lug-trujillo-shambar', name: 'Trujillo, el shámbar', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const g = (f: readonly Nodo[], l: readonly Grano[], sem: number, s = 1) => l.map((p, i) => barro(en(f, p, s), sem + i, 0.03, 4)), sombra = { sombra: M.negro, canto: M.negro };
    return { bg: bg({ a: '#8fa3a8' }), layers: [...aligera([
    // las esquinas del rombo, como en el muro
    capa('Esquinas, sombra', '#5f7379', ...esquina(30.4)),
    capa('Filetes', M.blanco, ...esquina(29.4), poly([[-28, 17], [-18.5, 17], [-18.5, 15.4], [-11, 15.4], [-11, 13.9], [11, 13.9], [11, 15.4], [18.5, 15.4], [18.5, 17], [28, 17], [28, 28], [-28, 28]])),
    capa('Esquinas y altar', M.negro, ...esquina(27.8), poly([[-28, 18], [-17.5, 18], [-17.5, 16.4], [-10, 16.4], [-10, 14.9], [10, 14.9], [10, 16.4], [17.5, 16.4], [17.5, 18], [28, 18], [28, 28], [-28, 28]])), capa('Esquinas, rojo', M.rojo, ...esquina(26.4)),
    trazo('Vapor', M.negro, 1.25, linea(vapor(-11.6, -10.8, 1, -1), 6), linea(vapor(16.2, -9.8, 0.95, 1), 6)), trazo('Vapor, filo', M.blanco, 0.34, linea(vapor(-11.6, -10.8, 1, -1), 6), linea(vapor(16.2, -9.8, 0.95, 1), 6)),
    // lo que lleva la sopa, apilado
    capa('Caldo', '#c9862a', poly(barro([[-17, 3, 1], [-16.4, -2], [-12, -6], [-4, -7], [6, -8], [13, -6.4], [16.8, -2], [17, 3, 1]], 4))),
    ...placa('Jamón', [barro(JAMON, 12)], 0.5, { ...sombra, cara: M.rojo, luz: '#c65a3c' }),
    trazo('Cuero', '#f0c98a', 1.1, linea([[-8.1, -7.3], [-8.5, -10.9], [-5.9, -14.5], [-1.4, -16.1], [2.5, -14.3]])), trazo('Vetas', M.hondo, 0.44, linea([[-6.4, -8.6], [-6.6, -11], [-5, -13.2]]), linea([[1.4, -13], [2.6, -10.4], [2, -7.6]])),
    { ...capa('Hueso', M.blanco, poly(ronda(-2.2, -11.4, 1.85, 1.65, 24))), stroke: 0.5, strokeColor: M.negro } as Layer, capa('Tuétano', M.rojo, poly(ronda(-2.2, -11.4, 0.7, 0.6))),
    ...placa('Ají mochero', [barro(AJI, 13, 0.03)], 0.4, { ...sombra, cara: M.ocre, luz: '#f6cd72' }), capa('Cabo del ají', M.negro, masa(barro([[9.2, -13, 1], [10, -14.4], [11.4, -15], [12.2, -17.4, 1], [13.2, -17, 1], [12.6, -14.8], [13.8, -13, 1], [12.4, -13.6, 1], [11.4, -12.6, 1], [10.4, -13.5, 1]], 14, 0.02, 3))), trazo('Pliegues del ají', '#9c6a18', 0.4, ...([[[10.6, -11.6], [10.7, -9], [10.4, -6.4]], [[12.4, -11.4], [12.2, -9.4]]] as Nodo[][]).map((l) => linea(l))),
    ...placa('Trigo', g(TRIGO, trigos, 40), 0.25, { ...sombra, cara: '#f0c98a', luz: '#f0c98a' }),
    ...placa('Arvejas', arvejas.map(([x, y]) => ronda(x, y, 1.75)), 0.3, { ...sombra, cara: '#c98f52', luz: '#c98f52' }), ...placa('Frejoles', g(FREJOL, frejoles, 50), 0.3, { ...sombra, cara: M.rojo, luz: M.rojo }),
    ...placa('Habas', g(HABA, habas, 60), 0.3, { ...sombra, cara: M.blanco, luz: M.blanco }), ...placa('Garbanzos', g(GARBANZO, garbanzos, 70), 0.3, { ...sombra, cara: M.ocre, luz: M.ocre }),
    trazo('Señas de las menestras', M.negro, 0.42, ...garbanzos.map((p) => linea(en([[-0.2, 1.6], [-0.5, 0.2], [0.1, -1.2]], p))), ...habas.map((p) => linea(en([[-2.7, -0.6], [-2.9, 0.4]], p))), ...trigos.map((p) => linea(en([[-1.1, 0], [1.1, 0]], p)))), capa('Ojo del frejol', M.blanco, ...frejoles.map((p) => poly(ronda(p[0] + 0.1, p[1] + 0.1, 0.45, 0.35, 8)))),
    // la vasija
    ...placa('Vasija', [barro(VASIJA, 20, 0.03)], 0.7, { sombra: M.negro, canto: M.hondo, cara: M.rojo, luz: M.rojo }), capa('Banda de la vasija', M.blanco, poly([[-17.2, 5.2], [17.2, 5.2], [14, 10.2], [-14, 10.2]])), trazo('Filo de la banda', M.negro, 0.5, 'M-17.1 5.2H17.1', 'M-14 10.2H14'),
    capa('Gradas', M.negro, ...[-13.4, -6.6, 0.2, 7].flatMap((x) => grada(x, 5.9, 1.06).map(poly))), trazo('Volutas', M.rojo, 0.8, ...[-13.4, -6.6, 0.2, 7].map((x) => voluta(x + 0.4, 5.8, 0.98))),
    ...placa('Borde', [barro([[-19.2, 1.6, 1], [19.2, 1.6, 1], [18.8, 3.8, 1], [-18.8, 3.8, 1]], 21, 0.04)], 0.4, { ...sombra, cara: M.ocre, luz: M.ocre }),
    ...rotulo('TRUJILLO', 19.3, 0.62, { cara: M.ocre, luz: '#f6cd72', canto: '#9c6a18', sombra: '#120c0b' }, 0.4),
    gasto('Barro a la vista', M.adobe, 21, 50, (x, y) => (y < -8 && !(x < -12 && y < -12)) || (y > 5 && y < 13), 0.32),
  ]), ...pie('Shámbar', M.blanco)] }; } } satisfies Template;
