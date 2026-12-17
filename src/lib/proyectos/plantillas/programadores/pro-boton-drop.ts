import { text, type Template } from '../../../botones/templates/kit';
import { boton, dato } from '../_foto';

export default {
  order: 29,
  id: 'pro-boton-drop', name: 'DROP TABLE', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#161616', () => [
    text('DROP TABLE\nproduccion;', { name: 'Consulta', font: 'JetBrains Mono', weight: 700, size: 6.8, color: '#ef6a5b', y: -3.4, maxW: 46 }),
    dato('-- era la de pruebas, ¿no?', 11.4, { name: 'Remate', font: 'JetBrains Mono', size: 3.4, color: '#f8f8f6', maxW: 40 }),
  ]),
} satisfies Template;
