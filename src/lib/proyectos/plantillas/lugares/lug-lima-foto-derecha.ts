// Lima, foto con marco (derecha). El dibujo del marco está en `_azulejo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_azulejo';
import { NOMBRE } from './_marco';

export default { order: 2, id: 'lug-lima-foto-derecha', name: `Lima, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
