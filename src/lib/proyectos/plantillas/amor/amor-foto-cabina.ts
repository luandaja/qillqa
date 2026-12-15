import type { Template } from '../../../botones/templates/kit';
import { boton, PAPEL } from '../_foto';
import { hueco } from '../_piezas';

export default {
  order: 32,
  id: 'amor-foto-cabina', name: 'Cabina de fotos (4 fotos)', style: 'Fotos', occasion: 'San Valentín',
  make: (s) => boton(s, PAPEL, () => ([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([x, y], i) =>
    hueco('rect', 34, x * 17.6, y * 17.6, { h: 34, name: `Foto ${i + 1}`, filter: { mode: 'bn', contrast: 22, bright: 6 } }))),
} satisfies Template;
