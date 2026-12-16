// Tumbes, foto con marco (arriba). El dibujo del marco está en `_mullu`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mullu';
import { NOMBRE } from './_marco';

export default { order: 23, id: 'lug-tumbes-foto-arriba', name: `Tumbes, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
