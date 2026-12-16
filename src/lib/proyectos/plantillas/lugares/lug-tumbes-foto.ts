// Tumbes, foto con marco (sola). El dibujo del marco está en `_mullu`.
import { conFoto } from './_mullu';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 23, id: 'lug-tumbes-foto', name: `Tumbes, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
