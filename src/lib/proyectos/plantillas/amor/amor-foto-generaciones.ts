import type { Template } from '../../../botones/templates/kit';
import { boton, duo, SANGRE, TINTA } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 35,
  id: 'amor-foto-generaciones', name: 'Tres generaciones (3 fotos)', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s) => boton(s, TINTA, () => ([['Abuela', '#3b1430', '#f2a7b5'], ['Mamá', '#5a1a0c', '#ffb27a'], ['Yo', '#123a35', '#b9dcb4']] as const).map(([name, dark, light], i) =>
    hueco('rect', [26, 20, 26][i], [-23, 0, 23][i], 0, { h: SANGRE, name, filter: duo(dark, light) }))),
} satisfies Template;
