import { text, type Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 33,
  id: 'fam-foto-se-busca', name: 'Se busca, en fotocopia', style: 'Fotos', occasion: 'Mascotas',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', round ? 34 : 46, 0, 0, { h: 27, filter: { mode: 'halftone', dark: TINTA, light: PAPEL, dots: 70, contrast: 20 } }),
    text('SE BUSCA', { name: 'Título', font: 'Archivo Black', size: round ? 6.4 : 9, color: TINTA, y: round ? -18.6 : -19.6, maxW: round ? 35 : 47 }),
    dato('Kabubi. Roba pantuflas.', round ? 18 : 18.4, { name: 'Delito', color: TINTA, size: round ? 3 : 3.8, maxW: round ? 34 : 47 }),
    dato('Recompensa: un hueso', round ? 22 : 23, { name: 'Recompensa', color: TINTA, size: round ? 2.5 : 3, weight: 400, maxW: round ? 27 : 47 }),
  ]),
} satisfies Template;
