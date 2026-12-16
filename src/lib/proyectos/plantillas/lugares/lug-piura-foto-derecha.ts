// Piura, foto con marco (derecha). El dibujo del marco está en `_negativo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_negativo';
import { NOMBRE } from './_marco';

export default { order: 12, id: 'lug-piura-foto-derecha', name: `Piura, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
