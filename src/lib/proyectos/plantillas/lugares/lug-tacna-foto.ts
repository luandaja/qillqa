// Tacna, foto con marco (sola). El dibujo del marco está en `_miculla`.
import { conFoto } from './_miculla';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 22, id: 'lug-tacna-foto', name: `Tacna, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
