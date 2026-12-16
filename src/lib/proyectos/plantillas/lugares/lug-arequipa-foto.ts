// Arequipa, foto con marco (sola). El dibujo del marco está en `_sillar`.
import { conFoto } from './_sillar';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 9, id: 'lug-arequipa-foto', name: `Arequipa, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
