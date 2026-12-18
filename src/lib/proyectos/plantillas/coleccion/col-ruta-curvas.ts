import { shape } from '../../../botones/templates/kit';
import { cerca, curva, lejos } from '../_coleccion';
import { capa, cardon, cardones, follaje, ichu, lomas, matas, MONTE, tolas, VERDE, volcan } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';

// la campiña seca de Arequipa: el volcán con su nieve en hilos, cardones y la carretera en curva
const grande = cardon(-18.8, 3.9, 12), chico = cardon(-9.4, 0.6, 4.6, -1);
export const paisaje: Paisaje = {
  km: { x: -8.8, y: -12.6, size: 8, maxW: 26 },
  trazos: { 'izq-der': curva([-25, 9], [[-17, 9], [-16, 4.8], [-9, 4.8]], [[0, 4.8], [0, 11.6], [9, 11.6]], [[15, 11.6], [17, 9], [25, 9]]) },
  fondo: () => [
    capa('Cerros', lejos, [[[-25, -1], [-21, -3], [-18, -2.6], [-14, -5.2], [-11.4, -4.2], [-8, -5.8], [-4, -3.4], [0, -2.8], [4, -1], [4, 2], [-25, 2]]], { opacity: 0.6 }),
    ...volcan(11, -0.6, 1),
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    capa('Andenes', cerca, 'M-25 1.6C-16 0.4 -10 1 -4 0.4L-4 0.75C-10 1.4 -16 0.8 -25 2ZM-2 2.2C6 1.4 14 2 25 0.8L25 1.15C14 2.4 6 1.8 -2 2.6ZM2 0.4C9 -0.2 16 0.4 25 -0.4L25 -0.1C16 0.8 9 0.2 2 0.75Z', { opacity: 0.6 }),
    capa('Cardón lejano', MONTE, chico.planta),
    capa('Tolas', MONTE, follaje(17.6, 5.2, 2.2, 1.5, 7) + follaje(12.6, 6.2, 1.5, 1.1, 11) + follaje(22.6, 3.6, 1.5, 1.1, 13)),
    capa('Cardón', MONTE, grande.planta), capa('Costillas del cardón', VERDE, grande.costillas),
    capa('Pasto', cerca, [...ichu(-22.6, 4.2, 2.4, 5), ...ichu(-15, 3.4, 2, 8), ...ichu(1.4, 4.6, 1.8, 9)]),
  ],
  frente: () => [
    capa('Tolas de adelante', MONTE, follaje(-7.4, 17.2, 2.8, 1.9, 17) + follaje(-12.2, 17.6, 1.9, 1.3, 19)), capa('Luz en las tolas', VERDE, follaje(-7.4, 17.2, 2.8, 1.9, 27, true) + follaje(-12.2, 17.6, 1.9, 1.3, 29, true)),
    capa('Pasto de adelante', cerca, [...ichu(-20.8, 18, 3.8, 31, 17), ...ichu(-2, 18, 3, 33), ...ichu(1.6, 18, 2, 35), ...ichu(21.6, 18, 2.8, 37)]),
  ],
  plano: { relieve: () => lomas(), adornos: [(x, y, k) => volcan(x + 1.6, y, 0.74 * k), cardones, tolas, cardones, matas] },
};
export default imanDeRuta({ order: 8, id: 'col-ruta-curvas', name: 'volcán', datos: { km: '514 km', tramo: 'Cusco a Arequipa', fecha: 'oct 2026', numero: 'N.º 2' }, paisaje });
