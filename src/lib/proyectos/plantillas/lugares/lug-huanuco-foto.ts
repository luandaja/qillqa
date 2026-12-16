// Huánuco, foto con marco (sola). El dibujo del marco está en `_kotosh`.
import { conFoto } from './_kotosh';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 21, id: 'lug-huanuco-foto', name: `Huánuco, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
