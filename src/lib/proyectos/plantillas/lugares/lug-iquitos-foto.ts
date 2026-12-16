// Iquitos, foto con marco (sola). El dibujo del marco está en `_llanchama`.
import { conFoto } from './_llanchama';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 24, id: 'lug-iquitos-foto', name: `Iquitos, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
