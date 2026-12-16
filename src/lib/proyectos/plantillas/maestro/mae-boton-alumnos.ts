import type { Template } from '../../../botones/templates/kit';
import { boton, dato, serif } from '../_foto';

export default {
  order: 5,
  id: 'mae-boton-alumnos', name: 'Gracias, de todos', style: 'Tipográfico', occasion: 'Día del Maestro',
  make: (s) => boton(s, '#1d4d3a', () => [
    serif('Gracias, miss', 9.4, -13.5, { name: 'Frase', maxW: 42 }),
    dato('Piero, Kenneth, Amaru,\nAlejandro, Raúl, Remy,\nMaurizio, Christian, Diego,\nAllison, Henry y Ximena', 6, { name: 'Alumnos', size: 3.5, color: '#f3d98a', maxW: 45 }),
  ]),
} satisfies Template;
