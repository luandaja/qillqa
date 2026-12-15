import { text, type Template } from '../../../botones/templates/kit';
import { boton, dato, duo, PAPEL, SANGRE, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 31,
  id: 'fam-foto-papa-lp', name: 'Disco de papá', style: 'Fotos', occasion: 'Día del Padre',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', SANGRE, 0, 11, { h: 48, filter: duo('#14110f', '#e4b45c') }),
    text('Papá canta', { name: 'Título', font: 'Archivo Black', size: 6.6, spacing: -0.2, color: '#b3261e', y: round ? -20 : -20.6, maxW: round ? 36 : 50 }),
    dato('grandes éxitos 1985–2027', round ? -15.2 : -15.4, { name: 'Bajada', color: TINTA, size: 2.6, maxW: round ? 40 : 50 }),
  ]),
} satisfies Template;
