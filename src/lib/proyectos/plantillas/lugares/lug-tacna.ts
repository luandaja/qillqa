import { claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, calado, dib, disco, lugar } from './_lugar';

export default lugar({
  id: 'tacna', order: 19, nombre: 'Tacna', dato: 'Arco Parabólico, 562 m', tono: 2,
  dibujo: () => [
    fondoLejos([[-20, -4], [-13, -8], [-6, -5], [5, -10], [12, -6], [19, -5]]),
    calado('Arco', claro, 'M-10.4 5C-7.4 -24.4 7.4 -24.4 10.4 5Z', 'M-7.2 5C-5 -18.6 5 -18.6 7.2 5Z'),
    dib('Héroes', tierra, ...[-3, 3].map((x) => `${caja(x - 1.5, 2, 3, 4)}${disco(x, -3, 0.9)}${poly([[x - 1.2, 2], [x - 1.1, -1.8], [x + 1.1, -1.8], [x + 1.2, 2]])}`)),
    dib('Pileta', claro, caja(-5.6, 4, 11.2, 1.2)),
    fondoCerca([[-19, 4.8], [-12, 5], [12, 5], [19, 4.8]]),
  ],
});
