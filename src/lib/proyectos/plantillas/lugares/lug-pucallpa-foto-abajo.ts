// Pucallpa, foto con marco (abajo). El dibujo del marco está en `_parque`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_parque';
import { NOMBRE } from './_marco';

export default { order: 25, id: 'lug-pucallpa-foto-abajo', name: `Pucallpa, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
