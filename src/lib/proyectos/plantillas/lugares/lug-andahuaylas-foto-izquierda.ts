// Andahuaylas, foto con marco (izquierda). El dibujo del marco está en `_waraka`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_waraka';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-andahuaylas-foto-izquierda', name: `Andahuaylas, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
