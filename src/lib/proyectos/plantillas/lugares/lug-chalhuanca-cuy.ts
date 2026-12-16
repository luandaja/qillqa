// Chalhuanca, gastronomía: el cuy al palo, plato que las fuentes locales dan para Aymaraes; en la foto de una feria de Chalhuanca el cuy
// asado va en su palo, con fuentes de mote al lado. Aquí dos personas chicas lo giran sobre la brasa.
import { bg, type Template } from '../../../botones/templates/kit';
import { PARED, pared, TAKU } from './_taku';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';

const { granate, rojo, naranja, ocre, blanco, carbon } = TAKU;
/** Cuy asado, de costado: cabeza grande y chata, sin cuello ni cola, patas cortas con los dedos a la vista. */
const CUY: Nodo[] = [[14.6, -5.6], [14.4, -8], [12, -10.2], [8.6, -10.6], [5, -10], [0, -11.2], [-6, -11], [-10.6, -8.8], [-12.4, -5.4], [-11.6, -2.4], [-12.6, -0.6], [-15.2, 0.4], [-16, 1.5, 1], [-14.6, 1.3, 1], [-14.4, 2.3, 1], [-13.2, 1.6, 1], [-12.4, 2.4, 1], [-11.4, 1.2], [-8.6, -0.8], [-4, -0.6], [2, -0.8], [4, 0.2], [4.8, 2.4, 1], [5.6, 1.4, 1], [6.6, 2.4, 1], [7, 1.1, 1], [8.2, 1.4, 1], [7.4, -0.6], [7.8, -2.2], [10.6, -2.6], [13.4, -3.6]];

export default { order: 2, id: 'lug-chalhuanca-cuy', name: 'Chalhuanca, el cuy al palo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pared(PARED.rosada, 37);
    p.fondo([[-14, -18, 16, 8, 1], [16, 6, 14, 8, 1]], [[9, -29, 14, 2], [12, -29, 20, 1.4], [-25, -29, 36, 1.6]], [[[-30, 13.6], [-14, 14.4], [2, 13.6], [30, 14.4]]]);
    p.dedadas('Horquetas', carbon, [[[[-18.6, 11.8], [-18.2, 2], [-18.6, -3]], 1.2, 0.2], [[[-18.6, -2.4], [-17, -4.8], [-16.6, -7.8]], 1, 0.3], [[[-18.6, -2.4], [-20.2, -4.8], [-20.6, -7.8]], 1, 0.3], [[[18.6, 11.8], [18.2, 2], [18.6, -3]], 1.2, 0.2], [[[18.6, -2.4], [17, -4.8], [16.6, -7.8]], 1, 0.3], [[[18.6, -2.4], [20.2, -4.8], [20.6, -7.8]], 1, 0.3]]);
    p.mancha('Cuy', rojo, [CUY], 0.1, 0.6);
    p.gasta('Cuy, descascarado', CUY, 22, 0.05, 0.8);
    p.dedadas('Cuy, cuero dorado', ocre, [[[[-8.8, -7.8], [-7.6, -5.4], [-8, -3]], 1.15, 0.5], [[[-5.2, -9], [-4, -5.8], [-4.6, -2.8]], 1.15, 0.5], [[[-1.6, -9.2], [-0.6, -5.8], [-1.2, -2.8]], 1.15, 0.5], [[[2, -8.6], [2.8, -5.8], [2.2, -3]], 1.15, 0.5]]);
    p.dedadas('Orejas', granate, [[[[8.4, -9.8], [6.6, -9], [5.8, -7]], 2.1, 0.2]]).dedadas('Palo', granate, [[[[-22.6, -4.8], [-12.6, -5.2]], 1.1, 0.2], [[[14.2, -5.4], [22.6, -5]], 1.1, 0.2]]).dedadas('Boca', granate, [[[[14.2, -4.4], [12.4, -4.6], [11.4, -5.2]], 0.5, 0.2]]);
    p.yemas('Ojo', carbon, [[10.8, -7.4, 0.75]]);
    p.yemas('Brasas', rojo, [[-7, 10.2, 1.6], [-3.6, 10.7, 1.7], [0, 10.4, 1.6], [3.6, 10.6, 1.7]]).yemas('Brasas encendidas', naranja, [[-5.4, 8.5, 1.3], [-1.8, 8.7, 1.4], [1.8, 8.6, 1.3]]);
    p.dedadas('Calor', naranja, [[[[-5.6, 6.6], [-6.4, 5], [-5.4, 3.2]], 0.8, 0.4], [[[-1.4, 6.8], [-2.2, 4.8], [-1.2, 2.8]], 0.8, 0.4], [[[2.4, 6.6], [1.6, 5], [2.6, 3.2]], 0.8, 0.4]]);
    p.gente('Quien atiza', granate, [[-13.2, 11.8, 0.95, 1, 'palo']]);
    // fuente de mote
    p.mancha('Fuente', granate, [[[7.2, 8, 1], [16.2, 7.8, 1], [15, 10.6], [13.2, 11.9], [10, 12], [8.2, 10.6]]], 0.08).yemas('Mote', blanco, [[8.6, 7.4, 0.8], [10.2, 7, 0.85], [11.8, 7.3, 0.85], [13.4, 7, 0.8], [14.8, 7.4, 0.8], [9.6, 5.9, 0.75], [11.2, 5.7, 0.8], [12.7, 5.8, 0.75]]);
    p.nombre(15.9, granate);
    return { bg: bg({ a: p.piedra }), layers: [...p.capas(), ...pie('Cuy al palo', granate)] };
  } } satisfies Template;
