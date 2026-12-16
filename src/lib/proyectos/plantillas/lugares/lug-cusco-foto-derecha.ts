// Cusco, foto con marco (derecha). El dibujo del marco está en `_telar`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_telar';
import { NOMBRE } from './_marco';

export default { order: 6, id: 'lug-cusco-foto-derecha', name: `Cusco, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
