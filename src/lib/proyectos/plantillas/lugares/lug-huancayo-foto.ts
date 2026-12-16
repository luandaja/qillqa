// Huancayo, foto con marco (sola). El dibujo del marco está en `_mate`.
import { conFoto } from './_mate';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 19, id: 'lug-huancayo-foto', name: `Huancayo, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
