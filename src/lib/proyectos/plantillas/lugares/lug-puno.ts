import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, dib, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'puno', order: 18, nombre: 'Puno', dato: 'Lago Titicaca, 3812 m', tono: 4,
  dibujo: () => [
    dib('Cerros', lejos, poly([[-25, -1], [-19, -5], [-13, -3.4], [-7, -6.4], [0, -1]])),
    fondoLejos([]),
    dib('Reflejo', cielo, raya(-16, 0.8, 9), raya(16, 1, 10), raya(-19, 3, 6)),
    // balsa de totora con su vela
    dib('Vela', claro, poly([[-3.6, -13.6], [6.8, -13.6], [7.8, -2.6], [-4.6, -2.6]])),
    linea('Esteras', lejos, 0.45, 'M-3.8 -11.4H7M-4 -9.2H7.2M-4.2 -7H7.4M-4.4 -4.8H7.6'),
    dib('Mástil', tierra, caja(1.2, -16, 0.8, 16)),
    dib('Balsa', claro, 'M-15.6 -6.6Q-14.4 -8.2 -12.6 -6.8Q-12.4 -0.4 -6 0.2H9Q15.4 -0.4 15.6 -6.8Q17.4 -8.2 18.6 -6.6Q18 4.6 9 5.2H-6Q-15 4.6 -15.6 -6.6Z'),
    linea('Amarres', cerca, 0.6, 'M-9.6 -0.6L-10.4 4.4M-5 0.2V5.2M0 0.2V5.2M5 0.2V5.2M10 0L10.6 5M14 -2.4L16 2.6M-12.2 -3.4L-14.8 0.6'),
    fondoCerca(onda(-25, 25, 48, (t) => 4 + 0.9 * Math.sin(10 * Math.PI * t))),
  ],
});
