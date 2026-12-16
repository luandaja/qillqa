// Ica, foto con marco (sola). El dibujo del marco está en `_paracas`.
import { conFoto } from './_paracas';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 17, id: 'lug-ica-foto', name: `Ica, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
