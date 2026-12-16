// Andahuaylas, foto con marco (abajo). El dibujo del marco está en `_waraka`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_waraka';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-andahuaylas-foto-abajo', name: `Andahuaylas, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
