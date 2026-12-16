// Quillabamba, foto con marco (sola). El dibujo del marco está en `_cushma`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cushma';
import { NOMBRE } from './_marco';

export default { order: 13, id: 'lug-quillabamba-foto', name: `Quillabamba, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
