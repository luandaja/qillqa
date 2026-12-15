import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { arco, caja, dib, disco, linea, lugar, raya, simetrico } from './_lugar';

const torre = (x: number) => simetrico(x, [[4.2, 4], [4.2, -4.6], [4.8, -4.6], [4.8, -5.8], [3.7, -5.8], [3.7, -10], [4.2, -10], [4.2, -10.9], [2.9, -10.9], [2.4, -13], [1, -14.2], [0.3, -14.4], [0.3, -16.4], [0, -16.4]]);
export default lugar({
  id: 'cusco', order: 5, nombre: 'Cusco', dato: '3399 m, Plaza de Armas', tono: 2,
  dibujo: () => [
    fondoLejos([[-18, -5], [-10, -9], [0, -11], [10, -9.5], [18, -5]]),
    dib('Catedral', cerca, caja(-15, -2.2, 30, 8), torre(-10.4), torre(10.4), simetrico(0, [[5, 4], [5, -5.6], [3.6, -6.2], [3, -8.2], [1.4, -9.6], [0.3, -10], [0.3, -12], [0, -12]])),
    dib('Vanos', cielo, [-10.4, 10.4].map((x) => arco(x - 1.4, -6.4, 1.6, 2.7) + arco(x + 1.4, -6.4, 1.6, 2.7)).join(''), disco(0, -5.6, 1.1)),
    dib('Puertas', claro, arco(0, 3.4, 3, 5.4), arco(-10.4, 3.4, 2, 3.8), arco(10.4, 3.4, 2, 3.8), raya(0, -2.9, 8.6, 0.5)),
    // el atrio, sobre piedra inca
    fondoCerca([[-20, 4], [-20, 3.2], [20, 3.2], [20, 4]], { fill: tierra }),
    linea('Piedras', lejos, 0.4, 'M-32 6.1H-17L-16 5.6H-6L-5 6.3H6L7 5.7H17L18 6.2H32M-21 3.8V6M-11 3.4V5.6M0 3.4V6.2M11 3.4V5.6M21 3.8V6M-26 6.2V9M-16 5.8V9M-6 5.8V9M6 6.2V9M16 5.8V9M26 6.2V9'),
  ],
});
