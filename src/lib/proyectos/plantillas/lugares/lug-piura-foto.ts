// Piura, foto con marco (sola). El dibujo del marco está en `_negativo`.
import { conFoto } from './_negativo';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 12, id: 'lug-piura-foto', name: `Piura, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
