// Tacna, foto con marco (arriba). El dibujo del marco está en `_miculla`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_miculla';
import { NOMBRE } from './_marco';

export default { order: 22, id: 'lug-tacna-foto-arriba', name: `Tacna, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
