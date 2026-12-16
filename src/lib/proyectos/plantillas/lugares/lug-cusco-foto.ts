// Cusco, foto con marco (sola). El dibujo del marco está en `_telar`.
import { conFoto } from './_telar';
import { NOMBRE } from './_marco';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 6, id: 'lug-cusco-foto', name: `Cusco, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') });
