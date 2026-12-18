import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos } from '../_coleccion';
import { algarrobo, arbol, capa, follaje, ichu, lomas, MONTE, pastos } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';

// el bosque seco del norte: algarrobos de tronco torcido y copa ancha, pasto amarillo y cerros bajos
export const paisaje: Paisaje = {
  km: { x: 6.6, y: -12.8, size: 7.8, maxW: 25 },
  fondo: () => [
    capa('Cerros', lejos, 'M-32 -1H-25C-20 -1.4 -17 -4.4 -12 -4.2C-8 -4 -6 -2.2 -2 -2.6C3 -3 6 -6 11 -5.6C16 -5.2 19 -1.4 25 -1H32V4H-32Z'),
    capa('Sombra de los cerros', cerca, 'M-12 -4.2C-8 -4 -6 -2.2 -2 -2.6C-5 -1 -8 -1.6 -9 0H-15C-12 -1.4 -13.6 -2.6 -12 -4.2ZM11 -5.6C16 -5.2 19 -1.4 25 -1L14 0C11 -1.4 13 -3.6 11 -5.6Z', { opacity: 0.4 }),
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    capa('Monte', MONTE, follaje(-3, -0.8, 3.6, 1.7, 5) + follaje(4, -0.6, 2.6, 1.4, 6) + follaje(-9, -0.2, 2.4, 1.3, 8) + follaje(23, -0.4, 2.2, 1.4, 12)),
    capa('Pasto', claro, [...ichu(-8, 3.8, 2.2, 3), ...ichu(0.6, 4, 2.6, 5), ...ichu(5.4, 3.8, 1.9, 7), ...ichu(-21.6, 4, 2.6, 9), ...ichu(22.6, 4, 2.4, 15)], { opacity: 0.8 }),
    ...algarrobo(13.6, 3.6, 0.8, -1), ...algarrobo(-16, 4, 1.02, 1),
  ],
  frente: () => [capa('Pasto de adelante', cerca, [...ichu(-21, 18, 4.2, 51, 17), ...ichu(-16, 18, 3, 53), ...ichu(3, 18, 3, 57), ...ichu(9, 18, 3.8, 59), ...ichu(20.6, 18, 4.4, 61, 17)]), capa('Espigas', claro, [...ichu(-20.4, 18, 4, 63, 5), ...ichu(20, 18, 4, 67, 5)])],
  plano: { relieve: () => lomas(), adornos: [(x, y, k) => arbol(x, y, 0.84 * k), (x, y, k) => arbol(x, y, 0.6 * k), pastos, (x, y, k) => arbol(x, y, 0.8 * k), pastos] },
};
export default imanDeRuta({ order: 12, id: 'col-ruta-seco', name: 'bosque seco', datos: { km: '209 km', tramo: 'Chiclayo a Piura', fecha: 'may 2027', numero: 'N.º 6' }, paisaje });
