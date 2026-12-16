// Chiclayo, foto con marco (abajo). El dibujo del marco está en `_orfebre`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_orfebre';
import { NOMBRE } from './_marco';

export default { order: 11, id: 'lug-chiclayo-foto-abajo', name: `Chiclayo, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
