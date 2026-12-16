// Ayacucho, foto con marco (izquierda). El dibujo del marco está en `_retablo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_retablo';
import { NOMBRE } from './_marco';

export default { order: 15, id: 'lug-ayacucho-foto-izquierda', name: `Ayacucho, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
