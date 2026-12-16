// Chachapoyas, foto con marco (derecha). El dibujo del marco está en `_lajas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_lajas';
import { NOMBRE } from './_marco';

export default { order: 27, id: 'lug-chachapoyas-foto-derecha', name: `Chachapoyas, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
