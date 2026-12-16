// Iquitos, foto con marco (izquierda). El dibujo del marco está en `_llanchama`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_llanchama';
import { NOMBRE } from './_marco';

export default { order: 24, id: 'lug-iquitos-foto-izquierda', name: `Iquitos, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
