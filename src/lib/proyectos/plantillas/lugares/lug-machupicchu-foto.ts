// Machu Picchu, foto con marco (sola). El dibujo del marco está en `_quero`.
import { conFoto } from './_quero';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 7, id: 'lug-machupicchu-foto', name: `Machu Picchu, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
