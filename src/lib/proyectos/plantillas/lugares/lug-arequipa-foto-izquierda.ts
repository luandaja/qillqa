// Arequipa, foto con marco (izquierda). El dibujo del marco está en `_sillar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_sillar';
import { NOMBRE } from './_marco';

export default { order: 9, id: 'lug-arequipa-foto-izquierda', name: `Arequipa, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
