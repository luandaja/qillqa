// Huancayo, foto con marco (derecha). El dibujo del marco está en `_mate`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mate';
import { NOMBRE } from './_marco';

export default { order: 19, id: 'lug-huancayo-foto-derecha', name: `Huancayo, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
