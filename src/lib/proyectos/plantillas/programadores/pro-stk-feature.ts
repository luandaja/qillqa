import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

// la excusa de siempre; arriba, en qué lenguaje se usa
export default {
  order: 35,
  id: 'pro-stk-feature', name: 'No es un bug (sticker)', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      placa(58, 32, 4, { name: 'Ventana', fill: '#24272b' }),
      text('// en todos los lenguajes', { name: 'Stack', font: 'JetBrains Mono', weight: 700, size: 3.2, color: '#9ed8c3', y: -9.6, maxW: 48 }),
      text('no es un bug,', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 5.6, color: '#f8f8f6', y: -1.6, maxW: 50 }),
      text('es una feature', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 5.6, color: '#f3d23b', y: 6.6, maxW: 50 }),
    ],
  }),
} satisfies AreaTemplate;
