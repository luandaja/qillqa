import { CURVE_K } from '../../../botones/model';
import type { Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, serif, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 42,
  id: 'fiesta-foto-quince', name: 'Quince, con borde de papel', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => boton(s, PAPEL, (round) => round ? [
    hueco('circle', 45, 0, 0),
    ...(['top', 'bottom'] as const).map((w) => ({ ...dato(w === 'top' ? 'Ximena Jacobo' : 'quince años, 2027', 0, { name: w === 'top' ? 'Nombre' : 'Fecha', color: TINTA, size: 3, maxW: 62 }),
      y: w === 'top' ? -25 : 25, curve: ((w === 'top' ? 1 : -1) * CURVE_K) / 25 })),
  ] : [
    hueco('rect', 50, 0, -4, { h: 42 }),
    serif('Ximena', 6.6, 21.4, { name: 'Nombre', color: TINTA, x: -13, maxW: 24 }),
    dato('quince, 2027', 21.8, { name: 'Fecha', color: TINTA, x: 15.5, size: 2.8, maxW: 20 }),
  ]),
} satisfies Template;
