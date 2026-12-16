// Lima, foto con marco (arriba). El dibujo del marco está en `_azulejo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_azulejo';
import { NOMBRE } from './_marco';

export default { order: 2, id: 'lug-lima-foto-arriba', name: `Lima, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
