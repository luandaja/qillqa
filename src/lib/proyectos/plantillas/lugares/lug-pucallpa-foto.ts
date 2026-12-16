// Pucallpa, foto con marco (sola). El dibujo del marco está en `_parque`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_parque';
import { NOMBRE } from './_marco';

export default { order: 25, id: 'lug-pucallpa-foto', name: `Pucallpa, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
