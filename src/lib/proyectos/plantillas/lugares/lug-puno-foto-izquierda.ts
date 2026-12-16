// Puno, foto con marco (izquierda). El dibujo del marco está en `_bordado`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_bordado';
import { NOMBRE } from './_marco';

export default { order: 16, id: 'lug-puno-foto-izquierda', name: `Puno, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
