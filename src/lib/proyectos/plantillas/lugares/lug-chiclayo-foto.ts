// Chiclayo, foto con marco (sola). El dibujo del marco está en `_orfebre`.
import { conFoto } from './_orfebre';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 11, id: 'lug-chiclayo-foto', name: `Chiclayo, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
