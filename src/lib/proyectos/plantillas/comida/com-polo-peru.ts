import type { AreaTemplate } from '../../../botones/templates/kit';
import { poloPlato } from './_plato';
import { PLATO as ceviche } from './_ceviche';

// los tres platos de bandera: el polo sale también en Fiestas Patrias
const t: AreaTemplate = {
  ...poloPlato('com-polo-peru', 'Pa’ chuparse los dedos', ceviche, {
    order: 38, base: '#24272b', tinta: '#f7e7c4', acento: '#f0b631',
    titulo: 'Pa’ chuparse los dedos', lista: 'ceviche · lomo saltado · ají de gallina',
  }),
  also: ['Fiestas Patrias'],
};
export default t;
