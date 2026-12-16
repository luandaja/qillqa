// Ica, foto con marco (arriba). El dibujo del marco está en `_paracas`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_paracas';
import { NOMBRE } from './_marco';

export default { order: 17, id: 'lug-ica-foto-arriba', name: `Ica, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
