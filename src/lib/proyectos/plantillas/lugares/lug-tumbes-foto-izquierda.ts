// Tumbes, foto con marco (izquierda). El dibujo del marco está en `_mullu`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mullu';
import { NOMBRE } from './_marco';

export default { order: 23, id: 'lug-tumbes-foto-izquierda', name: `Tumbes, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
