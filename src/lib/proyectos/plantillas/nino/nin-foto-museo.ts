import type { Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, serif, TINTA } from '../_foto';
import { hueco } from '../_piezas';
export default {
  order: 1,
  id: 'nin-foto-museo', name: 'Su dibujo, en el museo', style: 'Fotos', occasion: 'Día del Niño',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', round ? 37 : 46, 0, round ? -7 : -8, { h: round ? 27 : 33, name: 'Dibujo' }),
    dato('Mateo Quispe, 5 años', round ? 11 : 13.5, { name: 'Artista', color: TINTA, maxW: round ? 40 : 50 }),
    serif('Mi familia en la playa', 4.4, round ? 15.6 : 18.4, { name: 'Obra', color: TINTA, maxW: round ? 36 : 50 }),
    dato('Plumón sobre papel, 2026', round ? 19.6 : 22.6, { name: 'Técnica', color: '#555555', size: 2.6, weight: 400, maxW: round ? 30 : 50 }),
  ]),
} satisfies Template;
