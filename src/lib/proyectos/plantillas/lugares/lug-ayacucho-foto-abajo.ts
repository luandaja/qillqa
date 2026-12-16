// Ayacucho, foto con marco (abajo). El dibujo del marco está en `_retablo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_retablo';
import { NOMBRE } from './_marco';

export default { order: 15, id: 'lug-ayacucho-foto-abajo', name: `Ayacucho, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
