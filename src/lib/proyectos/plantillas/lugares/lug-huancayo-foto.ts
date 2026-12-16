// Huancayo, foto con marco (sola). El dibujo del marco está en `_mate`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mate';
import { NOMBRE } from './_marco';

export default { order: 19, id: 'lug-huancayo-foto', name: `Huancayo, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
