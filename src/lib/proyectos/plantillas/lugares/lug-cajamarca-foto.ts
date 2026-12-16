// Cajamarca, foto con marco (sola). El dibujo del marco está en `_cursivo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cursivo';
import { NOMBRE } from './_marco';

export default { order: 20, id: 'lug-cajamarca-foto', name: `Cajamarca, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
