import { cerca, cielo, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { dib, disco, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'pucallpa', order: 21, nombre: 'Pucallpa', dato: 'Laguna de Yarinacocha', tono: 2,
  dibujo: () => [
    dib('Orilla', cerca, poly([[-25, -1], ...onda(-25, 25, 60, (t) => -1 - 4.4 * Math.abs(Math.sin(7 * Math.PI * t)) ** 0.5 * Math.sin(Math.PI * t) ** 0.4), [25, -1]])),
    fondoLejos([]),
    dib('Reflejo', cielo, raya(-16, 0.8, 9), raya(17, 0.8, 8), raya(19, 2.8, 5)),
    // el bufeo colorado
    dib('Bufeo', claro, 'M-12.6 2.6C-12.4 -6 -5.6 -13.6 3.6 -13.4C7 -13.4 8.8 -11.8 9.8 -9.8L17.6 -5.6Q18.2 -4.4 16.6 -4.4L9 -5.6C4 -5.6 -1.6 -3.4 -4.6 3Z', 'M-5.4 -10.6Q-4.6 -13.2 -0.6 -14.6L1 -12.4Z', 'M1.6 -6.4Q1 -1.6 4.6 0.6Q6.4 -2.4 5.6 -6.2Z'),
    dib('Ojo', tierra, disco(8, -9.4, 0.7)),
    linea('Boca', tierra, 0.4, 'M17 -5.2L9.4 -7.4'),
    dib('Salpicado', claro, disco(-8.6, 3.2, 7, 1.2), disco(-16, 0, 0.7), disco(-1.4, 0.6, 0.6), disco(-15, -2.6, 0.5)),
    fondoCerca(onda(-25, 25, 48, (t) => 4 + 0.9 * Math.sin(8 * Math.PI * t))),
  ],
});
