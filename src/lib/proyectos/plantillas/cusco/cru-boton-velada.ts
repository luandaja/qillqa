import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif } from '../_foto';

export default {
  order: 6,
  id: 'cru-boton-velada', name: 'Toda la noche con la cruz', style: 'Tipográfico', occasion: 'Cruz Velacuy',
  make: (s) => boton(s, '#1f6b45', () => [
    serif('toda la noche\ncon la cruz', 9.6, -5, { name: 'Frase', maxW: 48 }),
    dato('velada del 2 de mayo', 14.6, { name: 'Fecha', color: '#f3d23b', maxW: 38 }),
  ]),
} satisfies Template;
