// Iquitos, foto con marco (derecha). El dibujo del marco está en `_llanchama`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_llanchama';
import { NOMBRE } from './_marco';

export default { order: 24, id: 'lug-iquitos-foto-derecha', name: `Iquitos, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
