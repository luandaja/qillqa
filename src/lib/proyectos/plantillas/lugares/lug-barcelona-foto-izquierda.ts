// Barcelona, foto con marco (izquierda). El dibujo del marco está en `_trencadis`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_trencadis';
import { NOMBRE } from './_marco';

export default { order: 41, id: 'lug-barcelona-foto-izquierda', name: `Barcelona, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
