// Quillabamba, foto con marco (sola). El dibujo del marco está en `_cushma`.
import { conFoto } from './_cushma';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 13, id: 'lug-quillabamba-foto', name: `Quillabamba, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
