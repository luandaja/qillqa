import type { Template } from '../../../botones/templates/kit';
import { boton, dato, gris, plena, TINTA, titular } from '../_foto';

export default {
  order: 31,
  id: 'amor-foto-boda-fecha', name: 'Reserva la fecha', style: 'Fotos', occasion: 'Boda',
  make: (s) => boton(s, TINTA, (round) => [
    plena(gris()),
    titular('12.06.27', round ? 12.5 : 15, 0, { name: 'Fecha', x: round ? 17.5 : 20.5, rot: -90, color: '#ff4b2b', maxW: round ? 41 : 52 }),
    dato('Eduardo y Yas', round ? 21 : 22.5, { name: 'Nombres', x: round ? -4 : -13, size: 3.6, maxW: 26 }),
  ]),
} satisfies Template;
