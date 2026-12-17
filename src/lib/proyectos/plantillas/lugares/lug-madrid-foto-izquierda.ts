// Madrid, foto con marco (izquierda). El dibujo del marco está en `_rotulo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_rotulo';
import { NOMBRE } from './_marco';

export default { order: 44, id: 'lug-madrid-foto-izquierda', name: `Madrid, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
