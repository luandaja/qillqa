import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif } from '../_foto';

export default {
  order: 20,
  id: 'nav-boton-santurantikuy', name: 'Santurantikuy', style: 'Tipográfico', occasion: 'Navidad',
  make: (s) => boton(s, '#1f5a3f', () => [
    serif('vine solo\na mirar', 12, -6, { name: 'Frase', maxW: 48 }),
    dato('Santurantikuy', 11.4, { name: 'Feria', size: 4, color: '#f3d23b', maxW: 40 }),
    dato('24 de diciembre', 17, { name: 'Fecha', size: 2.9, maxW: 32 }),
  ]),
} satisfies Template;
