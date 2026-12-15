import type { Template } from '../../../botones/templates/kit';
import { boton, dato, TINTA, titular } from '../_foto';

export default {
  order: 4,
  id: 'nin-boton-manda', name: 'Hoy manda', style: 'Tipográfico', occasion: 'Día del Niño',
  make: (s) => boton(s, '#f3d23b', () => [
    titular('MATEO', 21, 2.5, { name: 'Nombre', color: TINTA, maxW: 46 }),
    dato('hoy manda', -13.6, { name: 'Frase', color: TINTA, size: 5.2 }),
    dato('y no hay tarea', 17.6, { name: 'Remate', color: TINTA, size: 3.6, maxW: 34 }),
  ]),
} satisfies Template;
