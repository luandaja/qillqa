import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, caja, capa, follaje, linea, MONTE, OXIDO, tolas, VERDE, type Pt } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';
import { barandas, rioDesdeArriba, RECTOS, roca, SIN_CURVAS, tirantes } from './_puentes';

// el puente de arco de acero de los valles: dos costillas pintadas, sus péndolas y el río abajo
const R = 22, arco = (alto: number) => (x: number) => 4 - alto * (1 - (x / R) ** 2);
const alta = arco(12.4), baja = arco(10), xs = Array.from({ length: 41 }, (_, i) => -R + (i * 2 * R) / 40);
const costilla = (f: (x: number) => number, w: number) => linea(w, ...xs.map((x): Pt => [x, f(x)]));
const nudos = Array.from({ length: 13 }, (_, i) => -18 + i * 3);
export const paisaje: Paisaje = {
  km: { y: -13.6, size: 7.4 }, sin: SIN_CURVAS, trazos: RECTOS,
  fondo: () => [
    capa('Nevado', claro, [[[-12, -1], [-8, -3.4], [-6.4, -3.2], [-3, -6], [-1, -5.2], [0.8, -6.6], [4, -4], [6, -3.6], [10, -1], [10, 2], [-12, 2]]]),
    capa('Sombra del nevado', lejos, [[[0.8, -6.6], [4, -4], [6, -3.6], [10, -1], [3, -1], [3.6, -2.6], [1.6, -4]], [[-3, -6], [-1, -5.2], [-2.4, -3.6], [-1.4, -1.4], [-4, -1], [-3, -3]]], { opacity: 0.55 }),
    capa('Cerros', cerca, [[[-32, -1], [-25, -1], [-21, -4], [-17, -5], [-12, -2.6], [-7, -0.4], [0, 0.6], [7, -0.6], [12, -3.2], [17, -5.4], [21, -3.8], [25, -1], [32, -1], [32, 3], [-32, 3]]], { opacity: 0.85 }),
    shape('rect', 64, { name: 'Río', h: 34, y: 18.6, fill: AGUA }),
    capa('Orilla lejana', MONTE, follaje(-18, 1.8, 5, 1.4, 5) + follaje(-9, 2, 4.4, 1.1, 7)), capa('Orilla lejana', MONTE, follaje(0, 2.1, 5, 0.9, 9) + follaje(10, 1.9, 4.6, 1.2, 11) + follaje(19.6, 1.8, 5, 1.4, 13)),
    capa('Estribos', lejos, [caja(-32, 13, 9.5, 6), caja(22.5, 13, 9.5, 6)]),
    capa('Corriente', claro, 'M-16 15.6h9v0.35h-9ZM-3 16.4h11v0.35h-11ZM11 15.4h7v0.35h-7Z', { opacity: 0.8 }),
    capa('Péndolas', tierra, nudos.map((x) => caja(x - 0.14, baja(x), 0.28, 4 - baja(x)))),
    capa('Arco', OXIDO, [costilla(alta, 1), costilla(baja, 0.7), ...nudos.flatMap((x, i) => [linea(0.4, [x, alta(x)], [x, baja(x)]), ...(nudos[i + 1] ? [linea(0.36, [x, baja(x)], [nudos[i + 1], alta(nudos[i + 1])])] : [])])]),
  ],
  frente: () => [capa('Baranda', OXIDO, [caja(-32, 3.4, 64, 0.6), caja(-32, 14, 64, 1)])],
  orilla: () => [capa('Matas de la orilla', MONTE, follaje(-19, 17.2, 4, 1.3, 17) + follaje(20, 17.2, 4, 1.3, 19)), capa('Luz en las matas', VERDE, follaje(-19, 17.2, 4, 1.3, 27, true) + follaje(20, 17.2, 4, 1.3, 29, true))],
  plano: { relieve: () => rioDesdeArriba(), adornos: [(x, y, k) => roca(x - 2, y - 4, 1.2 * k), tolas, tolas, () => [], tolas], encima: () => [barandas(OXIDO, 1.2), tirantes(OXIDO, 5, 0.6)] },
};
export default imanDeRuta({ order: 19, id: 'col-ruta-arco', name: 'puente de arco', datos: { km: '62 km', tramo: 'Cusco a Urubamba', fecha: 'jul 2027', numero: 'N.º 13' }, paisaje });
