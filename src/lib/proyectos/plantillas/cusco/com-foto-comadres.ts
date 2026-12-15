import { type Template } from '../../../botones/templates/kit';
import { boton, dato, franja, plena, serif, TINTA } from '../_foto';

export default {
  order: 4,
  id: 'com-foto-comadres', name: 'Jueves de comadres (foto)', style: 'Fotos', occasion: 'Compadres y comadres',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ bright: -14 }),
    franja(round ? 9 : 12, 40, '#c3242f'),
    serif('jueves de comadres', 6.4, round ? 15.4 : 19.4, { name: 'Título', maxW: round ? 40 : 50 }),
    dato('las cuatro, 2027', round ? 21.4 : 25, { name: 'Grupo', size: 2.8, maxW: 30 }),
  ]),
} satisfies Template;
