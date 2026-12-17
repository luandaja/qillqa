import { type Template } from '../../../botones/templates/kit';
import { boton, dato, titular } from '../_foto';

export default {
  order: 16,
  id: 'pro-boton-vibe', name: 'Vibe coding', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#161616', () => [
    dato('de día', -17.4, { name: 'Antes', font: 'JetBrains Mono', size: 3.9, color: '#9ed8c3', maxW: 34 }),
    titular('VIBE\nCODING', 11.6, .6, { name: 'Frase', color: '#f8f8f6', maxW: 46 }),
    dato('de noche, vibe debugging', 16.4, { name: 'Remate', font: 'JetBrains Mono', color: '#f3d23b', maxW: 38 }),
  ]),
} satisfies Template;
