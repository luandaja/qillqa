// Arequipa, foto con marco (derecha). El dibujo del marco está en `_sillar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_sillar';
import { NOMBRE } from './_marco';

export default { order: 9, id: 'lug-arequipa-foto-derecha', name: `Arequipa, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
