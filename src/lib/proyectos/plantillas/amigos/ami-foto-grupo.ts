import type { Template } from '../../../botones/templates/kit';
import { boton, dato, plena, serif, TINTA } from '../_foto';

export default {
  order: 4,
  id: 'ami-foto-grupo', name: 'Los de siempre (foto)', style: 'Fotos', occasion: 'Grupo de amigos',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ mode: 'vintage', contrast: 6, bright: -22 }),
    serif('los de siempre', 8.6, round ? -16 : -21, { name: 'Grupo', maxW: round ? 42 : 50 }),
    dato('2016 a 2026', round ? -9.4 : -14.4, { name: 'Años' }),
  ]),
} satisfies Template;
