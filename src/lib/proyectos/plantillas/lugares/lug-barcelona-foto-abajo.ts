// Barcelona, foto con marco (abajo). El dibujo del marco está en `_trencadis`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_trencadis';
import { NOMBRE } from './_marco';

export default { order: 41, id: 'lug-barcelona-foto-abajo', name: `Barcelona, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
