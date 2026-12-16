// Machu Picchu, foto con marco (abajo). El dibujo del marco está en `_quero`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_quero';
import { NOMBRE } from './_marco';

export default { order: 7, id: 'lug-machupicchu-foto-abajo', name: `Machu Picchu, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
