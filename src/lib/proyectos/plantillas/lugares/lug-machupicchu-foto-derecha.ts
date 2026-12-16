// Machu Picchu, foto con marco (derecha). El dibujo del marco está en `_quero`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_quero';
import { NOMBRE } from './_marco';

export default { order: 7, id: 'lug-machupicchu-foto-derecha', name: `Machu Picchu, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
