// Andahuaylas, foto con marco (sola). El dibujo del marco está en `_waraka`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_waraka';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-andahuaylas-foto', name: `Andahuaylas, ${NOMBRE.sola}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('sola') } satisfies Template;
