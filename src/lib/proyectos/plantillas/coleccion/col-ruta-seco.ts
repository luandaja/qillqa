import { shape, type Template } from '../../../botones/templates/kit';
import { cerca, claro, lejos, ruta, tierra } from '../_coleccion';
import { capa, follaje, ichu, MONTE, rama, VERDE } from './_biomas';
import type { Pt } from '../_trazos';

// el bosque seco del norte: algarrobos de tronco torcido y copa ancha, pasto amarillo y cerros bajos
const tronco = (x: number, y: number, k: number, s: 1 | -1): Pt[][] => {
  const r = (p: readonly (readonly [number, number, number])[]) => rama(p.map(([u, v, w]) => [x + u * k * s, y + v * k, w * k] as const));
  return [r([[0.2, 0.4, 3], [0.3, -1.4, 1.9], [1.3, -3.6, 1.7], [0.5, -5.8, 1.5], [-0.6, -7.4, 1.2], [-2.8, -9.4, 0.8], [-4.8, -10.6, 0.4]]), r([[0.9, -4.4, 1.2], [2.8, -6.4, 1.1], [3, -8.4, 0.85], [4.8, -10.6, 0.4]]), r([[2.8, -6.6, 0.8], [5.2, -7.8, 0.65], [7, -9.4, 0.3]]), r([[0, -6.6, 0.9], [0.5, -9, 0.7], [0.2, -11.4, 0.3]]), r([[-1.6, -8.2, 0.6], [-4, -8.2, 0.5], [-6, -9.2, 0.25]])];
};
export default {
  order: 12,
  id: 'col-ruta-seco', name: 'Imán de ruta: bosque seco', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    capa('Cerros', lejos, 'M-32 -1H-25C-20 -1.4 -17 -4.4 -12 -4.2C-8 -4 -6 -2.2 -2 -2.6C3 -3 6 -6 11 -5.6C16 -5.2 19 -1.4 25 -1H32V4H-32Z'),
    capa('Sombra de los cerros', cerca, 'M-12 -4.2C-8 -4 -6 -2.2 -2 -2.6C-5 -1 -8 -1.6 -9 0H-15C-12 -1.4 -13.6 -2.6 -12 -4.2ZM11 -5.6C16 -5.2 19 -1.4 25 -1L14 0C11 -1.4 13 -3.6 11 -5.6Z', { opacity: 0.4 }),
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    capa('Monte', MONTE, follaje(-3, -0.8, 3.6, 1.7, 5) + follaje(4, -0.6, 2.6, 1.4, 6) + follaje(-9, -0.2, 2.4, 1.3, 8) + follaje(23, -0.4, 2.2, 1.4, 12)),
    capa('Pasto', claro, [...ichu(-8, 3.8, 2.2, 3), ...ichu(0.6, 4, 2.6, 5), ...ichu(5.4, 3.8, 1.9, 7), ...ichu(-21.6, 4, 2.6, 9), ...ichu(22.6, 4, 2.4, 15)], { opacity: 0.8 }),
    capa('Troncos', tierra, [...tronco(13.6, 3.6, 0.82, -1), ...tronco(-16, 4, 1.02, 1)]),
    capa('Copas', VERDE, follaje(13.2, -5.9, 7.6, 3, 31) + follaje(-15.6, -8.4, 9.4, 3.8, 41)),
    capa('Sombra de las copas', MONTE, follaje(14.6, -4.9, 5.4, 1.4, 33) + follaje(-13.8, -7, 7, 1.7, 43)),
    capa('Luz en las copas', '#8fb365', follaje(13.2, -6, 7.6, 3, 37, true) + follaje(-15.6, -8.5, 9.4, 3.8, 47, true)),
  ], [[-25, 9], [-10, 9], [10, 9], [25, 9]], { km: '209 km', tramo: 'Chiclayo a Piura', fecha: 'may 2027', numero: 'N.º 6' }, {
    km: { x: 6.6, y: -12.8, size: 7.8, maxW: 25 },
    frente: [capa('Pasto de adelante', cerca, [...ichu(-21, 18, 4.2, 51, 17), ...ichu(-16, 18, 3, 53), ...ichu(3, 18, 3, 57), ...ichu(9, 18, 3.8, 59), ...ichu(20.6, 18, 4.4, 61, 17)]), capa('Espigas', claro, [...ichu(-20.4, 18, 4, 63, 5), ...ichu(20, 18, 4, 67, 5)])],
  }),
} satisfies Template;
