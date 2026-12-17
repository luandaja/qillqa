// Madrid, foto con marco (derecha). El dibujo del marco está en `_rotulo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_rotulo';
import { NOMBRE } from './_marco';

export default { order: 44, id: 'lug-madrid-foto-derecha', name: `Madrid, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
