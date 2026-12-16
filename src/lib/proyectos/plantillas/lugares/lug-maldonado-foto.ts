// Puerto Maldonado, foto con marco (sola). El dibujo del marco está en `_tamshi`.
import { conFoto } from './_tamshi';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 28, id: 'lug-maldonado-foto', name: `Puerto Maldonado, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
