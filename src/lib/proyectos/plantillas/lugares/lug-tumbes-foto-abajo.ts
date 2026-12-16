// Tumbes, foto con marco (abajo). El dibujo del marco está en `_mullu`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mullu';
import { NOMBRE } from './_marco';

export default { order: 23, id: 'lug-tumbes-foto-abajo', name: `Tumbes, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
