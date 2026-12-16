// Quillabamba, foto con marco (derecha). El dibujo del marco está en `_cushma`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cushma';
import { NOMBRE } from './_marco';

export default { order: 13, id: 'lug-quillabamba-foto-derecha', name: `Quillabamba, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
