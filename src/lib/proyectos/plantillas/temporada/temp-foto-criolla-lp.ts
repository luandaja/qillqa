import { text, type Template } from '../../../botones/templates/kit';
import { boton, dato, duo, franja, SANGRE, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 38,
  id: 'temp-foto-criolla-lp', name: 'Disco de jarana', style: 'Fotos', occasion: 'Halloween y Canción Criolla',
  make: (s) => boton(s, TINTA, (round) => [
    hueco('rect', SANGRE, 0, -12, { h: 46, filter: duo('#1a1030', '#e58fa0') }),
    franja(11, 36, '#f2e3c2'),
    text('Jarana en casa', { name: 'Título', font: 'DM Serif Display', size: 6.6, color: '#9c1c2b', y: 15.6, maxW: round ? 41 : 50 }),
    dato('Lucho Quispe y su guitarra', 21.4, { name: 'Artista', color: TINTA, size: 2.6, maxW: round ? 32 : 50 }),
  ]),
} satisfies Template;
