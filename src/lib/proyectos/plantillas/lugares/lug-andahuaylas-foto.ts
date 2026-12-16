// Andahuaylas, foto con marco (sola). El dibujo del marco está en `_waraka`.
import { conFoto } from './_waraka';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 5, id: 'lug-andahuaylas-foto', name: `Andahuaylas, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
