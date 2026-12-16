// Ayacucho, foto con marco (derecha). El dibujo del marco está en `_retablo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_retablo';
import { NOMBRE } from './_marco';

export default { order: 15, id: 'lug-ayacucho-foto-derecha', name: `Ayacucho, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
