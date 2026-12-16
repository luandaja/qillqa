// Tacna, foto con marco (derecha). El dibujo del marco está en `_miculla`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_miculla';
import { NOMBRE } from './_marco';

export default { order: 22, id: 'lug-tacna-foto-derecha', name: `Tacna, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
