import { type Template } from '../../../botones/templates/kit';
import { boton, dato, titular, TINTA } from '../_foto';

export default {
  order: 5,
  id: 'pro-boton-viernes', name: 'Hoy es viernes', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#f3d23b', () => [
    dato('hoy es viernes', -17.4, { name: 'Día', size: 3.9, color: TINTA, maxW: 34 }),
    titular('NO SE\nDESPLIEGA', 11.6, .6, { name: 'Frase', color: TINTA, maxW: 49 }),
    dato('nos vemos el lunes', 16.4, { name: 'Dato', color: TINTA, maxW: 36 }),
  ]),
} satisfies Template;
