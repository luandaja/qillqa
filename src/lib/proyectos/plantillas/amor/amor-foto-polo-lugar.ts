import { asset, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { girar, hueco } from '../_piezas';

export default {
  order: 37,
  id: 'amor-foto-polo-lugar', name: 'Mi lugar favorito (foto)', style: 'Fotos', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({
    layers: girar([
      shape('rect', 178, { name: 'Polaroid', h: 226, fill: '#f8f8f6' }),
      hueco('rect', 154, 0, -24, { h: 154 }),
      text('mi lugar favorito', { name: 'Frase', font: 'Permanent Marker', size: 21, color: '#2763b3', y: 73, maxW: 156 }),
      text('14 · 02 · 2027', { name: 'Fecha', font: 'Permanent Marker', size: 12, color: '#c3242f', y: 95 }),
      shape('cinta-adhesiva', 66, { name: 'Cinta', h: 21, y: -112, rot: 4, fill: '#ef8fb1' }),
      asset('corazon', 44, { name: 'Corazón', x: 80, y: 34, rot: 14 }),
    ], -4, 0, 4),
  }),
} satisfies AreaTemplate;
