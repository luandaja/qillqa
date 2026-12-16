import type { Template } from '../../../botones/templates/kit';
import { boton, dato, serif, titular } from '../_foto';

export default {
  order: 40,
  id: 'temp-nav-boton-secreto', name: 'Amigo secreto', style: 'Tipográfico', occasion: 'Navidad',
  make: (s) => boton(s, '#a5182a', () => [
    serif('soy el amigo\nsecreto de', 7.4, -11.5, { name: 'Frase', maxW: 42 }),
    titular('XIMENA', 18, 7.5, { name: 'Nombre', color: '#f3d98a', maxW: 46 }),
    dato('tú no viste nada', 20.4, { name: 'Remate', size: 2.9, maxW: 30 }),
  ]),
} satisfies Template;
