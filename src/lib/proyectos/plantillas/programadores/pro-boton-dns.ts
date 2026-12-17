import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

// el haiku de toda caída: tres versos y siempre el mismo final
export default {
  order: 30,
  id: 'pro-boton-dns', name: 'Fue el DNS', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#1f2b4d', () => [
    text('no es el DNS', { name: 'Uno', font: 'JetBrains Mono', weight: 700, size: 4.6, color: '#f8f8f6', y: -11, maxW: 40 }),
    text('no puede ser el DNS', { name: 'Dos', font: 'JetBrains Mono', weight: 700, size: 4.6, color: '#f8f8f6', y: -3.4, maxW: 46 }),
    text('fue el DNS', { name: 'Remate', font: 'Anton', size: 11, color: '#f3d23b', y: 8, maxW: 44 }),
  ]),
} satisfies Template;
