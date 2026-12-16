// Piura, foto con marco (izquierda). El dibujo del marco está en `_negativo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_negativo';
import { NOMBRE } from './_marco';

export default { order: 12, id: 'lug-piura-foto-izquierda', name: `Piura, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
