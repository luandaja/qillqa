import type { Template } from '../../../botones/templates/kit';
import { boton, dato, gris, plena, TINTA, titular } from '../_foto';

export default {
  order: 40,
  id: 'fiesta-foto-numero', name: 'Los que cumples', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => boton(s, TINTA, (round) => [
    plena(gris()),
    titular('30', round ? 21 : 24, round ? -11 : -13, { name: 'Edad', x: round ? 11 : 15, color: '#ff5fa2' }),
    dato('Valentina', round ? 21 : 22.5, { name: 'Nombre', x: round ? 0 : -15, size: 3.8, maxW: 26 }),
  ]),
} satisfies Template;
