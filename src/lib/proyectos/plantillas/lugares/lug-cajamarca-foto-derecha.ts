// Cajamarca, foto con marco (derecha). El dibujo del marco está en `_cursivo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cursivo';
import { NOMBRE } from './_marco';

export default { order: 20, id: 'lug-cajamarca-foto-derecha', name: `Cajamarca, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
