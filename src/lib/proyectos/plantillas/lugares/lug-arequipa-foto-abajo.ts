// Arequipa, foto con marco (abajo). El dibujo del marco está en `_sillar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_sillar';
import { NOMBRE } from './_marco';

export default { order: 9, id: 'lug-arequipa-foto-abajo', name: `Arequipa, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
