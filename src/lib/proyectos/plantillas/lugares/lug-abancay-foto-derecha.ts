// Abancay, foto con marco (derecha). El dibujo del marco está en `_sayhuite`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_sayhuite';
import { NOMBRE } from './_marco';

export default { order: 4, id: 'lug-abancay-foto-derecha', name: `Abancay, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
