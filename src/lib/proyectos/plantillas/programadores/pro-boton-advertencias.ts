import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

export default {
  order: 6,
  id: 'pro-boton-advertencias', name: '214 advertencias', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#161616', () => [
    text('0 errores', { name: 'Errores', font: 'JetBrains Mono', weight: 700, size: 7.4, color: '#9ed8c3', y: -10, maxW: 46 }),
    text('214 advertencias', { name: 'Advertencias', font: 'JetBrains Mono', weight: 700, size: 7.4, color: '#f3d23b', y: 0, maxW: 50 }),
    text('se entrega', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 5.4, color: '#ffffff', y: 11.4, maxW: 40 }),
  ]),
} satisfies Template;
