// Abancay, foto con marco (sola). El dibujo del marco está en `_sayhuite`.
import { conFoto } from './_sayhuite';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 4, id: 'lug-abancay-foto', name: `Abancay, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
