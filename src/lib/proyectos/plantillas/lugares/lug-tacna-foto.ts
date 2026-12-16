// Tacna, foto con marco (sola). El dibujo del marco está en `_miculla`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_miculla';
import { NOMBRE } from './_marco';

export default { order: 22, id: 'lug-tacna-foto', name: `Tacna, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
