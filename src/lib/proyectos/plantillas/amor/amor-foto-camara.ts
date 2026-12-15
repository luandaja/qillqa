import { text, type Template } from '../../../botones/templates/kit';
import { boton, plena, TINTA } from '../_foto';

export default {
  order: 33,
  id: 'amor-foto-camara', name: 'Foto con fecha, como las de antes', style: 'Fotos', occasion: 'San Valentín',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ mode: 'vintage', contrast: 8 }),
    text("14  2 '27", { name: 'Fecha', font: 'JetBrains Mono', weight: 700, size: 4.4, color: '#ff8a3c', x: round ? 7 : 13, y: round ? 18.5 : 22.5, shadow: 0.9, shadowColor: '#ff3d00' }),
  ]),
} satisfies Template;
