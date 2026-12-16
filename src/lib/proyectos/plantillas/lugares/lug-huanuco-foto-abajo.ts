// Huánuco, foto con marco (abajo). El dibujo del marco está en `_kotosh`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_kotosh';
import { NOMBRE } from './_marco';

export default { order: 21, id: 'lug-huanuco-foto-abajo', name: `Huánuco, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
