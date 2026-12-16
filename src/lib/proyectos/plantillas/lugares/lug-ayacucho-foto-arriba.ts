// Ayacucho, foto con marco (arriba). El dibujo del marco está en `_retablo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_retablo';
import { NOMBRE } from './_marco';

export default { order: 15, id: 'lug-ayacucho-foto-arriba', name: `Ayacucho, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
