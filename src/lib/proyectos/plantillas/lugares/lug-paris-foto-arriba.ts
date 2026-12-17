// París, foto con marco (arriba). El dibujo del marco está en `_vitral`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_vitral';
import { NOMBRE } from './_marco';

export default { order: 34, id: 'lug-paris-foto-arriba', name: `París, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
