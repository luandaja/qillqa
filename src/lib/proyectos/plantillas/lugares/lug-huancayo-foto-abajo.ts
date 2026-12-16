// Huancayo, foto con marco (abajo). El dibujo del marco está en `_mate`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mate';
import { NOMBRE } from './_marco';

export default { order: 19, id: 'lug-huancayo-foto-abajo', name: `Huancayo, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
