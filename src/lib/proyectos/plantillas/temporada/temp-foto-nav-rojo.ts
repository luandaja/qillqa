import type { Template } from '../../../botones/templates/kit';
import { boton, duo, plena, serif, TINTA } from '../_foto';

export default {
  order: 36,
  id: 'temp-foto-nav-rojo', name: 'Feliz Navidad en rojo', style: 'Fotos', occasion: 'Navidad',
  make: (s) => boton(s, TINTA, (round) => [
    plena(duo('#3d0508', '#f0584a')),
    serif('feliz', 15, round ? -18 : -19.5, { name: 'Saludo', x: round ? 0 : -14, color: '#fff3e2', spacing: -0.4 }),
    serif('navidad', 15, round ? 17 : 19, { name: 'Fiesta', x: round ? 0 : 7, color: '#fff3e2', spacing: -0.4, maxW: round ? 40 : 50 }),
  ]),
} satisfies Template;
