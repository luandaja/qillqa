// Nazca, foto con marco (sola). El dibujo del marco está en `_pampa`.
import { conFoto } from './_pampa';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 3, id: 'lug-nazca-foto', name: `Nazca, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
