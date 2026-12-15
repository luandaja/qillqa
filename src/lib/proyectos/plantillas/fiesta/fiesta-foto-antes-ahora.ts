import type { Template } from '../../../botones/templates/kit';
import { boton, duo, SANGRE, TINTA, titular } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 45,
  id: 'fiesta-foto-antes-ahora', name: 'De inicial a la promo (2 fotos)', style: 'Fotos', occasion: 'Graduación',
  make: (s) => boton(s, TINTA, (round) => [
    hueco('rect', 35, -17.5, 0, { h: SANGRE, name: 'Foto de inicial', filter: duo('#14213d', '#f3c969') }),
    hueco('rect', 35, 17.5, 0, { h: SANGRE, name: 'Foto de hoy' }),
    titular('2012', 9, round ? 15.5 : 20, { name: 'Año de inicial', x: round ? -11.5 : -15 }),
    titular('2026', 9, round ? 15.5 : 20, { name: 'Año de la promo', x: round ? 11.5 : 15 }),
  ]),
} satisfies Template;
