// Londres, foto con marco (izquierda). El dibujo del marco está en `_nacar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_nacar';
import { NOMBRE } from './_marco';

export default { order: 41, id: 'lug-londres-foto-izquierda', name: `Londres, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
