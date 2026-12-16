// Lima, foto con marco (sola). El dibujo del marco está en `_azulejo`.
import { conFoto } from './_azulejo';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 2, id: 'lug-lima-foto', name: `Lima, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
