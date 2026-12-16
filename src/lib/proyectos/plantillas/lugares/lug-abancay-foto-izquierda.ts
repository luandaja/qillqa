// Abancay, foto con marco (izquierda). El dibujo del marco está en `_sayhuite`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_sayhuite';
import { NOMBRE } from './_marco';

export default { order: 4, id: 'lug-abancay-foto-izquierda', name: `Abancay, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
