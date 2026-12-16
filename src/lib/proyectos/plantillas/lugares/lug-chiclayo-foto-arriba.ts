// Chiclayo, foto con marco (arriba). El dibujo del marco está en `_orfebre`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_orfebre';
import { NOMBRE } from './_marco';

export default { order: 11, id: 'lug-chiclayo-foto-arriba', name: `Chiclayo, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
