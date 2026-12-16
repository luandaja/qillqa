// Iquitos, foto con marco (arriba). El dibujo del marco está en `_llanchama`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_llanchama';
import { NOMBRE } from './_marco';

export default { order: 24, id: 'lug-iquitos-foto-arriba', name: `Iquitos, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
