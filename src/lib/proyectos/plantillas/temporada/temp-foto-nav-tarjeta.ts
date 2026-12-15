import type { Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, serif, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 35,
  id: 'temp-foto-nav-tarjeta', name: 'Tarjeta de Navidad', style: 'Fotos', occasion: 'Navidad',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', round ? 40 : 46, 0, round ? -4.5 : -5, { h: round ? 29 : 36 }),
    serif('Familia Quispe', 6.2, round ? 14.6 : 18.4, { name: 'Familia', color: '#8f1d1d', maxW: round ? 38 : 46 }),
    dato('Navidad 2026', round ? 19.8 : 23.4, { name: 'Fecha', color: TINTA, size: 2.6, weight: 400, maxW: 32 }),
  ]),
} satisfies Template;
