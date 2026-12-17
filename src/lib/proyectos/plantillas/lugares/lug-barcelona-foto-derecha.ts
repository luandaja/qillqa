// Barcelona, foto con marco (derecha). El dibujo del marco está en `_trencadis`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_trencadis';
import { NOMBRE } from './_marco';

export default { order: 41, id: 'lug-barcelona-foto-derecha', name: `Barcelona, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
