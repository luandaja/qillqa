import type { Template } from '../../../botones/templates/kit';
import { boton, PAPEL, TINTA, titular } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 34,
  id: 'temp-foto-an-ocho', name: 'Lo mejor del año (8 fotos)', style: 'Fotos', occasion: 'Año Nuevo',
  fits: ['square'],
  make: (s) => boton(s, PAPEL, () => [
    ...[-1, 0, 1].flatMap((y) => [-1, 0, 1].map((x) => [x, y])).filter(([x, y]) => x || y).map(([x, y], i) =>
      hueco('rect', x ? 25 : 18.6, x * 22.6, y * 22.6, { h: y ? 25 : 18.6, name: `Foto ${i + 1}` })),
    titular('2026', 8.4, 0, { name: 'Año', color: TINTA, maxW: 16 }),
  ]),
} satisfies Template;
