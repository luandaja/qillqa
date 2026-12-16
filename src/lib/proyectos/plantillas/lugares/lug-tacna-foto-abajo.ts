// Tacna, foto con marco (abajo). El dibujo del marco está en `_miculla`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_miculla';
import { NOMBRE } from './_marco';

export default { order: 22, id: 'lug-tacna-foto-abajo', name: `Tacna, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
