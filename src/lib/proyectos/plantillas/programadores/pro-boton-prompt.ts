import { type Template } from '../../../botones/templates/kit';
import { boton, dato, titular, TINTA } from '../_foto';

export default {
  order: 18,
  id: 'pro-boton-prompt', name: 'Mi prompt tiene 3 páginas', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#f3d23b', () => [
    dato('mi prompt tiene', -15.4, { name: 'Antes', font: 'JetBrains Mono', size: 3.9, color: TINTA, maxW: 36 }),
    titular('3 PÁGINAS', 12.4, .2, { name: 'Frase', color: TINTA, maxW: 48 }),
    dato('y leyó la primera', 14.6, { name: 'Remate', font: 'JetBrains Mono', size: 3.6, color: TINTA, maxW: 38 }),
  ]),
} satisfies Template;
