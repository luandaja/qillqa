// Huaraz, foto con marco (sola). El dibujo del marco está en `_chavin`.
import { conFoto } from './_chavin';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 18, id: 'lug-huaraz-foto', name: `Huaraz, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
