import type { Template } from '../../../botones/templates/kit';
import { boton, dato, PAPEL, SANGRE, serif, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 30,
  id: 'amor-foto-boda-papel', name: 'Nuestra boda, en papel', style: 'Fotos', occasion: 'Boda',
  make: (s) => boton(s, PAPEL, (round) => [
    hueco('rect', SANGRE, 0, -13, { h: 44 }),
    serif('Andrea y Luis', 9.4, 15, { name: 'Nombres', color: TINTA, maxW: round ? 40 : 50 }),
    dato('Cusco, 12 de junio de 2027', 21.6, { name: 'Lugar y fecha', color: TINTA, size: 2.7, weight: 400, maxW: round ? 33 : 50 }),
  ]),
} satisfies Template;
