import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const DESTELLOS = 'M-98.31-14.83L-95.92-5.96L-87.06-3.57L-95.92-1.19L-98.31 7.68L-100.7-1.19L-109.56-3.57L-100.7-5.96ZM101.69-15.35L103.36-9.15L109.57-7.47L103.36-5.8L101.69 0.4L100.02-5.8L93.82-7.47L100.02-9.15ZM91.69 2.99L93 7.86L97.88 9.18L93 10.49L91.69 15.36L90.38 10.49L85.5 9.18L90.38 7.86Z';

export default {
  order: 14,
  id: 'temp-an-polo-vida-nueva', name: 'Año nuevo, vida nueva', style: 'Gráfico', occasion: 'Año Nuevo',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('AÑO NUEVO,', { name: 'Frase', font: 'Archivo Black', size: 19.5, color: '#f3d23b', x: 1.5, y: -123.36, spacing: 3, maxW: 174.7 }),
      text('VIDA', { name: 'Palabra 1', font: 'Anton', size: 90, color: '#f8f8f6', y: -50.3, maxW: 225 }),
      text('NUEVA', { name: 'Palabra 2', font: 'Anton', size: 90, color: '#f8f8f6', y: 33.1, maxW: 225 }),
      drawing('M-72.5-10.5C-57.5 19.5 12.5 13.5 72.5 0.9M55-13.5L72.5 0.9L51.25 13.5', [145, 27], { name: 'Flecha', x: 17.5, y: 83.93, filled: false, stroke: 5.5, strokeColor: '#f3d23b' }),
      drawing(DESTELLOS, [219.13, 30.71], { name: 'Destellos', x: -1.69, y: -119.65, fill: '#f3d23b' }),
    ],
  }),
} satisfies AreaTemplate;
