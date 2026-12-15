import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

export default {
  order: 37,
  id: 'amor-foto-polo-lugar', name: 'Mi lugar favorito (foto)', style: 'Fotos', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({
    layers: [
      hueco('rect', 190, 0, -22, { h: 235 }),
      text('mi lugar favorito', { name: 'Frase', font: 'Instrument Serif', size: 23, color: '#161616', y: 117, maxW: 190 }),
    ],
  }),
} satisfies AreaTemplate;
