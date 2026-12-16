// Tarapoto, foto con marco (sola). El dibujo del marco está en `_lamas`.
import { conFoto } from './_lamas';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 26, id: 'lug-tarapoto-foto', name: `Tarapoto, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
