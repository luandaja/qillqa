import { boton, girar, ov, pon, text, linea, curva, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// el aviso pegado en la puerta la noche del 31
const N = '#1b1620';
export default { order: 11, id: 'stickers-y-mis-dulces-2', name: 'No hay dulces', style: 'Fiesta', occasion: 'Halloween',
  make: (s: any) => boton(s, '#e3681c', () => [
    linea('Tablas de la puerta', '#b94d10', 0.7, ['M-14.6 -40V40', 'M13.8 -40V40']),
    ...girar([
      pon('Hoja, sombra', '#8f3a0c', 'M-21.6 -16.4L22.8 -17.2L23.4 17.6L-21.2 18.4Z'),
      pon('Hoja', '#fbf7ee', 'M-22.6 -18L21.8 -18.6L22.4 11.4L16.8 16.6L-22.2 17Z'), pon('Esquina que se despega', '#d8d0bf', curva([[22.4, 11.4, 1], [18.6, 11.4], [15.8, 11, 1], [16.8, 16.6, 1]])), linea('Doblez', '#e6decb', 0.4, 'M-22.4 -0.8L22.1 -1.2'),
      pon('Cinta', '#f0cf7a', ['M-6.4 -21.2L6 -21.8L6.4 -15.8L-6 -15.2Z'], { opacity: 0.8 }),
      text('no hay', { name: 'Aviso', font: 'Permanent Marker', size: 12.4, color: N, x: -0.6, y: -8, maxW: 39 }), text('dulces', { name: 'Aviso, segunda línea', font: 'Permanent Marker', size: 12.4, color: N, x: 0.4, y: 3.6, maxW: 39 }),
      text('(sí hay, toca otra vez)', { name: 'Letra chica', font: 'Permanent Marker', size: 3.5, color: N, x: -2.6, y: 12.6, maxW: 36 }),
    ], -6, 0, 0.6),
  ] as Layer[]) };
