import { curva, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { gotita } from '../_taller/_verano-agua';
// globo de agua: cargado abajo, jebe tenso y el nudo arriba
const A = '#2763b3', F = { font: 'Archivo Black', color: '#f8f8f6', maxW: 56 };
export default { order: 2, id: 'car-tomatodo-municion', name: 'No es agua', style: 'Gráfico', occasion: 'Carnaval', product: 'tomatodo', zone: 'frente', base: '#9ec7c0',
  make: () => ({ layers: justas([
    pon('Globo', A, [
      'M-3.4 -37.6C-6 -33 -12 -29 -19 -22.6C-29 -13.4 -34 -1 -34 13C-34 35 -19 48.6 0 48.6C19 48.6 34 35 34 13C34 -1 29 -13.4 19 -22.6C12 -29 6 -33 3.4 -37.6Z',
      // brillos del jebe, calados
      curva([[-26.8, -1], [-24.6, -8], [-17.6, -16.4], [-14.8, -15.6], [-20, -8], [-22.6, 0], [-25, 2]]),
      curva([[8, 44.4], [17.4, 40.4], [24, 33.4], [25.4, 34.6], [19.4, 42], [9.4, 46]]),
    ], { holes: true }),
    pon('Nudo', A, [curva([[-5.6, -39.4], [0, -41.2], [5.6, -39.4], [5.4, -37.4, 1], [-5.4, -37.4, 1]]), curva([[-3, -41.6, 1], [-7.6, -47.2], [-6.4, -50.4, 1], [-2.6, -49], [1.4, -51, 1], [4.4, -49], [8.4, -50, 1], [7.4, -46], [3, -41.6, 1], [0, -42.8]])]),
    pon('Gotas', A, [gotita(20.6, -38.4, 4.4, -60), gotita(29.4, -27.6, 2.9, -38)]),
    text('no es', { ...F, name: 'Frase 1', size: 12.2, y: -0.6 }), text('agua, es', { ...F, name: 'Frase 2', size: 12.2, y: 11.8 }), text('munición', { ...F, name: 'Remate', size: 11.6, y: 25 }),
  ]) }) };
