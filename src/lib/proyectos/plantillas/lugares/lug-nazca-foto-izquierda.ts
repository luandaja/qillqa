// Nazca, foto con marco (izquierda). El dibujo del marco está en `_pampa`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_pampa';
import { NOMBRE } from './_marco';

export default { order: 3, id: 'lug-nazca-foto-izquierda', name: `Nazca, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
