// Londres, foto con marco (arriba). El dibujo del marco está en `_nacar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_nacar';
import { NOMBRE } from './_marco';

export default { order: 41, id: 'lug-londres-foto-arriba', name: `Londres, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
