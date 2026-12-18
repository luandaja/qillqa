import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, caja, capa, FIERRO, ichu, linea, matas, VERDE, type Pt } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';
import { barandas, rioDesdeArriba, RECTOS, roca, SIN_CURVAS, tirantes } from './_puentes';

// el puente reticulado de fierro de la Panamericana: cerros pelados, el valle verde y el río que baja de la sierra
const ALTO = -6.6, nudos = [-18, -12, -6, 0, 6, 12, 18];
const cercha = (w: number, dx = 0, dy = 0) => {
  const l = (a: Pt, b: Pt, k = 1) => linea(w * k, [a[0] + dx, a[1] + dy], [b[0] + dx, b[1] + dy]);
  return [l([-18.4, ALTO], [18.4, ALTO], 1.3), l([-24, 3.6], [-18, ALTO], 1.3), l([18, ALTO], [24, 3.6], 1.3), ...nudos.map((x) => l([x, ALTO], [x, 3.8], 0.75)), ...nudos.slice(0, -1).map((x, i) => (i < 3 ? l([x, ALTO], [x + 6, 3.6], 0.85) : l([x + 6, ALTO], [x, 3.6], 0.85)))];
};
export const paisaje: Paisaje = {
  km: { y: -13, size: 8 }, sin: SIN_CURVAS, trazos: RECTOS,
  fondo: () => [
    capa('Cerros', lejos, [[[-32, -1], [-25, -1], [-20, -3.6], [-15, -4.4], [-10, -2.8], [-4, -4.8], [2, -5.6], [8, -3.4], [14, -5], [19, -3], [25, -1], [32, -1], [32, 3], [-32, 3]]]),
    capa('Sombra de los cerros', cerca, [[[-15, -4.4], [-10, -2.8], [-5, -0.6], [-11, 0], [-13, -2]], [[2, -5.6], [8, -3.4], [12, -0.8], [5, 0], [3.6, -2.4]], [[14, -5], [19, -3], [25, -1], [17, 0], [15.6, -2.4]]], { opacity: 0.55 }),
    capa('Valle', VERDE, 'M-32 0.4C-20 -0.5 -8 0.3 2 -0.1C14 -0.6 22 0.2 32 -0.2V5H-32Z'),
    shape('rect', 64, { name: 'Cauce', h: 32, y: 18.4, fill: lejos }),
    capa('Río', AGUA, 'M-13 13C-6 14.6 8 14 17 13V19H-11Z'), capa('Corriente', claro, 'M-7 15.6h7v0.35h-7ZM3 16.3h8v0.35h-8Z', { opacity: 0.8 }),
    capa('Pilares', tierra, [-18, 18].map((x): Pt[] => [[x - 2.6, 13], [x + 2.6, 13], [x + 2, 19], [x - 2, 19]])),
    capa('Cercha del otro lado', tierra, cercha(0.5, 1.2, -0.5), { opacity: 0.55 }), capa('Cercha', FIERRO, cercha(0.95)),
  ],
  frente: () => [capa('Larguero', FIERRO, [caja(-32, 3.4, 64, 0.7), caja(-32, 14, 64, 1.1)])],
  orilla: () => [capa('Caña brava', VERDE, [...ichu(-21, 18, 4, 5, 17), ...ichu(-12.6, 18, 2.8, 7), ...ichu(21.6, 18, 3.8, 9, 17)])],
  plano: { relieve: () => rioDesdeArriba(VERDE), adornos: [(x, y, k) => roca(x - 2, y - 4, 1.2 * k), matas, matas, () => [], matas], encima: () => [barandas(FIERRO, 1.1), tirantes(FIERRO, 4, 0.55)] },
};
export default imanDeRuta({ order: 20, id: 'col-ruta-fierro', name: 'puente de fierro', datos: { km: '173 km', tramo: 'Arequipa a Camaná', fecha: 'ago 2027', numero: 'N.º 14' }, paisaje });
