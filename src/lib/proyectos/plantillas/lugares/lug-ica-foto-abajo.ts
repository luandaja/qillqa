// Ica, foto con marco (abajo). El dibujo del marco está en `_paracas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_paracas';
import { NOMBRE } from './_marco';

export default { order: 17, id: 'lug-ica-foto-abajo', name: `Ica, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
