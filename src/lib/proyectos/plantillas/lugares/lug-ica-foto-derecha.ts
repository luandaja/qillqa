// Ica, foto con marco (derecha). El dibujo del marco está en `_paracas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_paracas';
import { NOMBRE } from './_marco';

export default { order: 17, id: 'lug-ica-foto-derecha', name: `Ica, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
