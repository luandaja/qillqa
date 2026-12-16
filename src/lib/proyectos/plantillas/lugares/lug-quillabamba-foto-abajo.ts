// Quillabamba, foto con marco (abajo). El dibujo del marco está en `_cushma`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cushma';
import { NOMBRE } from './_marco';

export default { order: 13, id: 'lug-quillabamba-foto-abajo', name: `Quillabamba, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
