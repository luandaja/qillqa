// Pucallpa, foto con marco (arriba). El dibujo del marco está en `_parque`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_parque';
import { NOMBRE } from './_marco';

export default { order: 25, id: 'lug-pucallpa-foto-arriba', name: `Pucallpa, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
