import { cerca, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { cinta, dib, disco, lugar } from './_lugar';

export default lugar({
  id: 'piura', order: 13, nombre: 'Piura', dato: 'Tierra de algarrobos', tono: 0,
  dibujo: () => [
    dib('Sol', claro, disco(-13, -9, 4.6)),
    fondoLejos(onda(-25, 25, 40, (t) => -1 - 4 * Math.sin(Math.PI * t) ** 2 * (1 + 0.6 * Math.sin(5 * t)))),
    dib('Copa', cerca, disco(5, -10.6, 11, 3.6), disco(-2, -8.4, 6, 2.6), disco(13, -8, 6.6, 2.6), disco(5.4, -13, 7, 3)),
    dib('Tronco', tierra, cinta([[5.8, -11, 0.7], [4.6, -7, 1], [6.4, -3, 1.3], [5, 1, 1.5], [6, 6, 2.4]])),
    dib('Rama izquierda', tierra, cinta([[-3, -9, 0.4], [1.4, -6.8, 0.7], [5.6, -3, 1.1]])),
    dib('Rama derecha', tierra, cinta([[13.8, -8.6, 0.4], [9.6, -6, 0.7], [6, -1.6, 1.1]])),
    fondoCerca(onda(-25, 25, 30, (t) => 4 + 1.6 * Math.sin(2 * Math.PI * t))),
  ],
});
