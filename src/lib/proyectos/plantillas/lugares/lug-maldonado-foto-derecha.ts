// Puerto Maldonado, foto con marco (derecha). El dibujo del marco está en `_tamshi`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_tamshi';
import { NOMBRE } from './_marco';

export default { order: 28, id: 'lug-maldonado-foto-derecha', name: `Puerto Maldonado, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
