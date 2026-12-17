// Venecia, foto con marco (sola). El dibujo del marco está en `_murrina`.
import { conFoto } from './_murrina';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 5, id: 'lug-venecia-foto', name: `Venecia, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('sola') });
