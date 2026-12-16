// Chachapoyas, foto con marco (sola). El dibujo del marco está en `_lajas`.
import { conFoto } from './_lajas';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 27, id: 'lug-chachapoyas-foto', name: `Chachapoyas, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
