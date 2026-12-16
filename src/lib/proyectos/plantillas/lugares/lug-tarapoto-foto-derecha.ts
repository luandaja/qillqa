// Tarapoto, foto con marco (derecha). El dibujo del marco está en `_lamas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_lamas';
import { NOMBRE } from './_marco';

export default { order: 26, id: 'lug-tarapoto-foto-derecha', name: `Tarapoto, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
