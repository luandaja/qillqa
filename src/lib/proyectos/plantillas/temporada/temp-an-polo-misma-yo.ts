import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const PUNTOS = 'M95.5 0A4.5 4.5 0 1 0 104.5 0A4.5 4.5 0 1 0 95.5 0ZM-104.5 0A4.5 4.5 0 1 0-95.5 0A4.5 4.5 0 1 0-104.5 0Z';

export default {
  order: 15,
  id: 'temp-an-polo-misma-yo', name: 'Año nuevo, misma yo', style: 'Gráfico', occasion: 'Año Nuevo',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('AÑO NUEVO,', { name: 'Frase', font: 'Archivo Black', size: 19.5, color: '#f3d23b', x: 1.5, y: -123.36, spacing: 3, maxW: 180.4 }),
      text('MISMA', { name: 'Palabra 1', font: 'Anton', size: 84.41, color: '#f8f8f6', y: -53.53, maxW: 225 }),
      text('YO', { name: 'Palabra 2', font: 'Anton', size: 90, color: '#f8f8f6', y: 28.29, maxW: 225 }),
      drawing('M72.5-10.5C57.5 19.5-12.5 13.5-72.5 0.9M-55-13.5L-72.5 0.9L-51.25 13.5', [145, 27], { name: 'Flecha', x: -17.5, y: 79.12, filled: false, stroke: 5.5, strokeColor: '#f3d23b' }),
      drawing(PUNTOS, [209, 9], { name: 'Puntos', y: -123.22, fill: '#f3d23b' }),
    ],
  }),
} satisfies AreaTemplate;
