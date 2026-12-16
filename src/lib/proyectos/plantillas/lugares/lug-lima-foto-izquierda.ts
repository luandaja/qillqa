// Lima, foto con marco (izquierda). El dibujo del marco está en `_azulejo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_azulejo';
import { NOMBRE } from './_marco';

export default { order: 2, id: 'lug-lima-foto-izquierda', name: `Lima, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
