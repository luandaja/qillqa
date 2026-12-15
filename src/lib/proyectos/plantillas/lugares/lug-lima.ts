import { cerca, cielo, claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { caja, dib, disco, linea, lugar, raya, simetrico } from './_lugar';

export default lugar({
  id: 'lima', order: 1, nombre: 'Lima', dato: 'Faro de Miraflores', tono: 4,
  dibujo: () => [
    fondoLejos([]),
    dib('Reflejo', cielo, raya(13, 0.6, 12), raya(17, 2.2, 8), raya(11, 3.8, 6)),
    dib('Faro', claro, simetrico(-8, [[3.2, 0], [2.1, -11], [2.8, -11], [2.8, -12], [1.5, -12], [1.5, -14.6], [0, -16.6]])),
    dib('Franjas', tierra, simetrico(-8, [[2.95, -2.4], [2.72, -4.8]]), simetrico(-8, [[2.48, -7.2], [2.26, -9.4]]), caja(-8.6, -14.2, 1.2, 1.8)),
    fondoCerca([[-19, 0.5], [-15, -1], [-1, -1], [2, 1.5], [4, 6], [10, 7.6], [18, 6]]),
    // el parapente de la Costa Verde
    dib('Vela', cerca, 'M6 -9.4Q13 -16.6 20 -10.4Q13 -13 6 -9.4Z'),
    linea('Cuerdas', cerca, 0.35, 'M6.6 -9.7L13.2 -4.6L19.4 -10.6M11 -12.1L13.2 -4.6L15.4 -12.3'),
    dib('Piloto', cerca, disco(13.2, -4.4, 0.9), caja(12.6, -4, 1.3, 2.6)),
  ],
});
