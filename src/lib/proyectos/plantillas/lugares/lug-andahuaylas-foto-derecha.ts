// Andahuaylas, foto con marco (derecha). El dibujo del marco está en `_waraka`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_waraka';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-andahuaylas-foto-derecha', name: `Andahuaylas, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
