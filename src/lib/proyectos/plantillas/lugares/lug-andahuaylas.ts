import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { dib, disco, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'andahuaylas', order: 8, nombre: 'Andahuaylas', dato: 'Sóndor y Pacucha', tono: 1,
  dibujo: () => [
    fondoLejos([[-18, -6], [-11, -4], [10, -4], [18, -8], [21, -5]]),
    // Sóndor: un cerro en andenes redondos con su escalinata
    dib('Sóndor', cerca, 'M-21 5C-13 3.6 -11 -11.6 -4.6 -12H2.6C9 -11.6 11 3.6 19 5Z'),
    linea('Andenes', lejos, 0.5, 'M-8.4 -8.6Q-1 -7 6.4 -8.6M-10.6 -5.2Q-1 -3 8.6 -5.2M-12.8 -1.6Q-1 1 10.8 -1.6M-15.4 2Q-1 4.6 13.4 2'),
    dib('Escalera', claro, poly([[-2.6, 5], [-1.8, -12], [-0.2, -12], [0.6, 5]])),
    linea('Peldaños', cerca, 0.35, ...Array.from({ length: 12 }, (_, i) => `M-3 ${3.6 - i * 1.35}H1`)),
    dib('Usnu', claro, poly([[-4, -12], [-3.6, -13.6], [1.6, -13.6], [2, -12]])),
    fondoCerca([[-19, 3.2], [-8, 4], [8, 4], [19, 3.2]], { fill: tierra }),
    dib('Laguna', cielo, disco(2, 6.9, 17, 1.7)),
    dib('Reflejo', claro, raya(-3, 6.3, 9, 0.5), raya(7, 7.3, 8, 0.5)),
  ],
});
