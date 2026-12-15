import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { octogono } from './_formas';

export default {
  order: 1,
  id: 'stk-alto', name: 'Alto en… (octógono)', style: 'Gráfico', occasion: 'Grupo de amigos',
  product: 'sticker', zone: 'contorno', base: '#161616', edge: 1,
  make: () => ({
    layers: [
      octogono(58, { name: 'Filete', fill: '#e6e4dc' }), octogono(51, { name: 'Centro', fill: '#0f0f0f' }),
      text('ALTO EN', { name: 'Alto en', font: 'Fredoka Variable', weight: 600, color: '#e6e4dc', size: 7.9, spacing: 0.4, y: -5.7, maxW: 41 }),
      text('DRAMA', { name: 'Qué', font: 'Fredoka Variable', weight: 600, color: '#e6e4dc', size: 12.3, spacing: 0.5, y: 4.8, maxW: 45 }),
    ],
  }),
} satisfies AreaTemplate;
