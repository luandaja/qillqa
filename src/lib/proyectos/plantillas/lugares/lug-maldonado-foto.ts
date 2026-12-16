// Puerto Maldonado, foto con marco (sola). El dibujo del marco está en `_tamshi`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_tamshi';
import { NOMBRE } from './_marco';

export default { order: 28, id: 'lug-maldonado-foto', name: `Puerto Maldonado, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
