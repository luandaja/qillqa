import type { Template } from '../../../botones/templates/kit';
import { boton, dato, franja, plena, SANGRE, TINTA, titular } from '../_foto';

export default {
  order: 4,
  id: 'mae-foto-salon', name: 'El salón completo (foto)', style: 'Fotos', occasion: 'Día del Maestro',
  make: (s) => boton(s, '#f3d23b', (round) => [
    plena({ contrast: 4 }, { y: 9 }),
    franja(-SANGRE / 2, round ? -6 : -9, '#f3d23b'),
    titular('3.º B', round ? 9.6 : 10, round ? -19 : -20.6, { name: 'Salón', color: TINTA, maxW: 40 }),
    dato('con la miss Marcela, 2026', round ? -9.8 : -12.4, { name: 'Frase', color: TINTA, maxW: round ? 44 : 50 }),
  ]),
} satisfies Template;
