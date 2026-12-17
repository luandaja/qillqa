// Madrid, foto con marco (sola). El dibujo del marco está en `_rotulo`.
import { conFoto } from './_rotulo';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 44, id: 'lug-madrid-foto', name: `Madrid, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('sola') });
