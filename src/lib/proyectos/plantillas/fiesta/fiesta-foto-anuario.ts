import type { Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, serif, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 46,
  id: 'fiesta-foto-anuario', name: 'Página del anuario', style: 'Fotos', occasion: 'Graduación',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', 30, 0, -6, { h: 35, filter: { mode: 'bn', contrast: 8 } }),
    serif('Valentina Quispe', 5.8, 16.2, { name: 'Nombre', color: TINTA, maxW: round ? 40 : 50 }),
    dato('La que llegaba tarde. Promo 2026', 21.2, { name: 'Frase', color: TINTA, size: 2.6, weight: 400, maxW: round ? 32 : 50 }),
  ]),
} satisfies Template;
