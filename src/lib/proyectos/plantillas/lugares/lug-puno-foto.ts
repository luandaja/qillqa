// Puno, foto con marco (sola). El dibujo del marco está en `_bordado`.
import { conFoto } from './_bordado';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 16, id: 'lug-puno-foto', name: `Puno, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
