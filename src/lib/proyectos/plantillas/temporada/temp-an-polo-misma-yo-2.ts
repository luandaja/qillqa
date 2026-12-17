import { curva, girar, linea, ov, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const A = '#f5c62c', N = '#24272b';
export default { order: 15, id: 'temp-an-polo-misma-yo-2', name: 'Misma yo, lavar a mano', style: 'Gráfico', occasion: 'Año Nuevo', product: 'polo', tech: 'impreso', zone: 'frente', base: N,
  make: () => ({ layers: justas([
    text('MISMA', { name: 'Frase 1', font: 'Anton', size: 104, color: '#f8f8f6', x: 0, y: -78, maxW: 240 }), text('YO', { name: 'Frase 2', font: 'Anton', size: 118, color: '#f8f8f6', x: -58, y: 32, maxW: 118 }),
    linea('Hilo roto', A, 1.8, ['M66 -24C60 -14 70 -8 64 2', 'M58 8C54 14 62 18 60 24']),
    ...girar([
      pon('Etiqueta lavada', A, curva([[-31, -24, 1], [-12, -27.4], [8, -23.6], [32, -26.4, 1], [33.4, -4], [30.6, 20], [34, 44, 1], [12, 41.6], [-10, 45.4], [-33, 42, 1], [-30.4, 16], [-34, -4]])),
      linea('Arrugas', N, 1.3, ['M-33 -5C-27 -7 -24 -3 -20 -5', 'M-16 45C-14 41 -18 40 -16 37', 'M19 -25C18 -21 22 -20 20 -16']),
      pon('Tina con mano', N, ['M-15 -15L-12.4 -1H12.4L15 -15H12L10 -4H-10L-12 -15Z', curva([[-7, -16, 1], [-4.6, -18.8], [5, -15], [8, -10.4], [4, -9], [-1, -10.6], [-4.4, -13]])]),
      text('lavar', { name: 'Cuidado 1', font: 'Special Elite', size: 14, color: N, x: 0, y: 12, maxW: 50 }), text('a mano', { name: 'Cuidado 2', font: 'Special Elite', size: 14, color: N, x: 0, y: 29, maxW: 50 }),
    ], -7, 62, 48),
  ]) }) };
