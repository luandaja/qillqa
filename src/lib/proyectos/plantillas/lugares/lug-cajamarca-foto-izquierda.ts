// Cajamarca, foto con marco (izquierda). El dibujo del marco está en `_cursivo`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_cursivo';
import { NOMBRE } from './_marco';

export default { order: 20, id: 'lug-cajamarca-foto-izquierda', name: `Cajamarca, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
