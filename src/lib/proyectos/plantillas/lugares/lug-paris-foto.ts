// París, foto con marco (sola). El dibujo del marco está en `_vitral`.
import { conFoto } from './_vitral';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 34, id: 'lug-paris-foto', name: `París, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('sola') });
