import type { Template } from '../../../botones/templates/kit';
import { boton, gris, plena, TINTA, titular } from '../_foto';

const AMARILLO = '#ffce00';

export default {
  order: 33,
  id: 'temp-foto-an-2027', name: '2027 en las esquinas', style: 'Fotos', occasion: 'Año Nuevo',
  make: (s) => boton(s, TINTA, (round) => [
    plena(gris({ contrast: 18 })),
    titular('20', round ? 20 : 23, round ? -12 : -13.5, { name: 'Siglo', x: round ? -11.5 : -16, color: AMARILLO }),
    titular('27', round ? 20 : 23, round ? 12.5 : 14.5, { name: 'Año', x: round ? 11.5 : 16, color: AMARILLO }),
  ]),
} satisfies Template;
