// Cajamarca, foto con marco (sola). El dibujo del marco está en `_cursivo`.
import { conFoto } from './_cursivo';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 20, id: 'lug-cajamarca-foto', name: `Cajamarca, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
