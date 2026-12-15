import type { Template } from '../../../botones/templates/kit';
import { boton, duo, plena, serif } from '../_foto';

export default {
  order: 3,
  id: 'muj-foto-primera', name: 'La primera de la familia (foto)', style: 'Fotos', occasion: 'Día de la Mujer',
  make: (s) => boton(s, '#3c1f66', (round) => [
    plena(duo('#2a1148', '#a98bd6')),
    serif('la primera ingeniera', 6.4, round ? 12.5 : 16, { name: 'Frase', maxW: round ? 44 : 51 }),
    serif('de la familia', 6.4, round ? 18.8 : 22.4, { name: 'Remate', maxW: round ? 34 : 51 }),
  ]),
} satisfies Template;
