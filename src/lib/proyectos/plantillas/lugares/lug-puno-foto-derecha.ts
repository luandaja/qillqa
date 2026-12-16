// Puno, foto con marco (derecha). El dibujo del marco está en `_bordado`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_bordado';
import { NOMBRE } from './_marco';

export default { order: 16, id: 'lug-puno-foto-derecha', name: `Puno, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
