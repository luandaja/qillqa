import type { Template } from '../../../botones/templates/kit';
import { boton, SANGRE } from '../_foto';
import { hueco } from '../_piezas';

const ROJO = '#d91023';

export default {
  order: 30,
  id: 'peru-foto-bandera', name: 'Tu foto en la bandera', style: 'Fotos', occasion: 'Fiestas Patrias',
  make: (s) => boton(s, ROJO, () => [
    hueco('rect', 25, 0, 0, { h: SANGRE, filter: { mode: 'bn', contrast: 16, bright: 10 } }),
  ]),
} satisfies Template;
