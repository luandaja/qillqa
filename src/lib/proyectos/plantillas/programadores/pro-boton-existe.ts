import { type Template } from '../../../botones/templates/kit';
import { boton, dato, titular } from '../_foto';

// la función que la IA jura que existe
export default {
  order: 32,
  id: 'pro-boton-existe', name: 'Esa función existe', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#6a3d9a', () => [
    dato('según la IA,', -16.4, { name: 'Antes', font: 'JetBrains Mono', size: 3.9, color: '#f8f8f6', maxW: 34 }),
    titular('ESA FUNCIÓN\nEXISTE', 9.6, .2, { name: 'Frase', color: '#f8f8f6', maxW: 48 }),
    dato('(no existe)', 16, { name: 'Remate', font: 'JetBrains Mono', size: 3.9, color: '#f3d23b', maxW: 36 }),
  ]),
} satisfies Template;
