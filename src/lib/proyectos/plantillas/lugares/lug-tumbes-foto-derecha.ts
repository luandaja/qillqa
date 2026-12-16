// Tumbes, foto con marco (derecha). El dibujo del marco está en `_mullu`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_mullu';
import { NOMBRE } from './_marco';

export default { order: 23, id: 'lug-tumbes-foto-derecha', name: `Tumbes, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
