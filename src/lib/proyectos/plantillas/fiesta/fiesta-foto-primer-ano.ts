import type { Template } from '../../../botones/templates/kit';
import { boton, dato, franja, PAPEL, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 41,
  id: 'fiesta-foto-primer-ano', name: 'Día 1 y año 1 (2 fotos)', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', 34, -17.6, -4, { h: 62, name: 'Foto del día 1' }),
    hueco('rect', 34, 17.6, -4, { h: 62, name: 'Foto de hoy' }),
    franja(16, 36, PAPEL, 'Papel'),
    dato('día 1', round ? 19.4 : 21, { name: 'Antes', color: TINTA, x: round ? -8.5 : -14, size: round ? 3.4 : 4 }),
    dato('año 1', round ? 19.4 : 21, { name: 'Ahora', color: TINTA, x: round ? 8.5 : 14, size: round ? 3.4 : 4 }),
  ]),
} satisfies Template;
