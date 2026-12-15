import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif, titular } from '../_foto';

export default {
  order: 2,
  id: 'com-boton-compadre', name: 'El compadre', style: 'Tipográfico', occasion: 'Compadres y comadres',
  make: (s) => boton(s, '#1f3b6e', () => [
    serif('compadre', 13.5, -9, { name: 'Palabra', maxW: 48 }),
    titular('MATEO', 13, 6.4, { name: 'Ahijado', color: '#f3d23b', maxW: 46 }),
    dato('su padrino, para lo que sea', 17.6, { name: 'Frase', size: 2.9, maxW: 36 }),
  ]),
} satisfies Template;
