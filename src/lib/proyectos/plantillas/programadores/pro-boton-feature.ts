import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

export default {
  order: 36,
  id: 'pro-boton-feature', name: 'No es un bug', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#24272b', () => [
    text('no es\nun bug,', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 8.4, color: '#f8f8f6', y: -8, maxW: 46 }),
    text('es una\nfeature', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 8.4, color: '#f3d23b', y: 10, maxW: 46 }),
  ]),
} satisfies Template;
