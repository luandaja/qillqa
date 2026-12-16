// Trujillo, foto con marco (sola). El dibujo del marco está en `_friso`.
import { conFoto } from './_friso';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 10, id: 'lug-trujillo-foto', name: `Trujillo, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
