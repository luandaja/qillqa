// Tarapoto, foto con marco (arriba). El dibujo del marco está en `_lamas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_lamas';
import { NOMBRE } from './_marco';

export default { order: 26, id: 'lug-tarapoto-foto-arriba', name: `Tarapoto, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
