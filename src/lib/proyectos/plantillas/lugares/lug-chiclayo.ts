import { cerca, claro, fondoCerca, fondoLejos } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, dib, disco, lugar, raya } from './_lugar';

export default lugar({
  id: 'chiclayo', order: 12, nombre: 'Chiclayo', dato: 'Tumi de Lambayeque', tono: 5,
  dibujo: () => [
    // huacas de adobe gastadas por la lluvia
    fondoLejos([[-21, -3], [-19, -7], [-11, -7.6], [-9, -4], [7, -4], [10, -9], [18, -8.4], [21, -3]]),
    dib('Tumi', claro, 'M-6.4 -10A6.4 6.4 0 0 1 6.4 -10Z', caja(-3.4, -10.4, 6.8, 5.6), caja(-4.6, -9.2, 9.2, 1.6), poly([[-2.4, -5], [2.4, -5], [2.4, -0.6], [-2.4, -0.6]]), 'M-11.4 -3.4Q-7 -0.8 -2.4 -0.8H2.4Q7 -0.8 11.4 -3.4C11 2.4 6.4 5.8 0 5.8C-6.4 5.8 -11 2.4 -11.4 -3.4Z'),
    dib('Rostro', cerca, poly([[-2.5, -8.6], [-0.6, -8.1], [-0.6, -7.3], [-2.5, -7.6]]), poly([[2.5, -8.6], [0.6, -8.1], [0.6, -7.3], [2.5, -7.6]]), raya(0, -6.1, 2.6, 0.6), ...[-4.2, -2.1, 0, 2.1, 4.2].map((x) => disco(x, -11.4 - (4.2 - Math.abs(x)) * 0.55, 0.6)), raya(0, -3.4, 4.4, 0.6), raya(0, -1.8, 4, 0.6)),
    fondoCerca([[-18, 4.6], [-9, 6.4], [9, 6.4], [18, 4.6]]),
  ],
});
