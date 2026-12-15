import { cielo, claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, calado, dib, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'abancay', order: 4, nombre: 'Abancay', dato: 'Puente Pachachaca, 1654', tono: 0,
  dibujo: () => [
    fondoLejos([[-20, -6], [-13, -10], [-9, -8], [-1, -16], [3, -13], [6, -14], [14, -6], [20, -5]]),
    dib('Nieve', claro, poly([[-5, -12], [-1, -16], [3, -13], [6, -14], [9.6, -10.4], [7, -11.4], [5, -9.4], [2.6, -11], [0.4, -8.8], [-2, -11.4]])),
    dib('Río', cielo, caja(-10, 3, 20, 6)),
    dib('Reflejo', claro, raya(-2, 5.4, 6), raya(3, 7, 5)),
    calado('Puente', tierra, 'M-32 0.6L-12 -1.6Q0 -3.6 12 -1.6L32 0.6V9H-32Z', 'M-8.6 9V6.6A8.6 7.6 0 0 1 8.6 6.6V9Z'),
    linea('Dovelas', claro, 0.5, 'M-9.8 9V6.6A9.8 8.8 0 0 1 9.8 6.6V9'),
    fondoCerca([[-19, 4.6], [-14, 3.6], [-10, 7], [-9, 8.8], [9, 8.8], [11, 6], [15, 3.4], [20, 4.8]]),
  ],
});
