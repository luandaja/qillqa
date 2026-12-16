// Pucallpa, foto con marco (sola). El dibujo del marco está en `_parque`.
import { conFoto } from './_parque';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 25, id: 'lug-pucallpa-foto', name: `Pucallpa, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
