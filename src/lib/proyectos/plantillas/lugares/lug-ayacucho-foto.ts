// Ayacucho, foto con marco (sola). El dibujo del marco está en `_retablo`.
import { conFoto } from './_retablo';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 15, id: 'lug-ayacucho-foto', name: `Ayacucho, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
