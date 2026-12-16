// Trujillo, foto con marco (arriba). El dibujo del marco está en `_friso`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_friso';
import { NOMBRE } from './_marco';

export default { order: 10, id: 'lug-trujillo-foto-arriba', name: `Trujillo, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
