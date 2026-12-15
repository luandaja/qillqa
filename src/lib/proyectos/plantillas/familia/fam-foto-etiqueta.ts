import { shape, type Template } from '../../../botones/templates/kit';
import { boton, dato, plena, TINTA } from '../_foto';

export default {
  order: 32,
  id: 'fam-foto-etiqueta', name: 'Nombre en cinta rotuladora', style: 'Fotos', occasion: 'Mascotas',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ contrast: 6 }),
    shape('rect', 25, { name: 'Cinta', h: 6.4, x: round ? 0 : -11, y: round ? 17 : 20.5, fill: '#111111' }),
    dato('LUNA', round ? 17 : 20.5, { name: 'Nombre', x: round ? 0 : -11, size: 4.2, spacing: 1.2, maxW: 22 }),
  ]),
} satisfies Template;
