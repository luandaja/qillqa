// Londres, foto con marco (sola). El dibujo del marco está en `_nacar`.
import { conFoto } from './_nacar';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 41, id: 'lug-londres-foto', name: `Londres, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('sola') });
