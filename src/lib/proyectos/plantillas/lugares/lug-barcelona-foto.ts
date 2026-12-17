// Barcelona, foto con marco (sola). El dibujo del marco está en `_trencadis`.
import { conFoto } from './_trencadis';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 41, id: 'lug-barcelona-foto', name: `Barcelona, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('sola') }, { filo: '#f4c21a' });
