import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

export default {
  order: 4,
  id: 'pro-boton-maquina', name: 'En mi máquina funciona', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#2763b3', () => [
    text('en mi\nmáquina\nfunciona', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 9.6, color: '#ffffff', y: 0, maxW: 48 }),
  ]),
} satisfies Template;
