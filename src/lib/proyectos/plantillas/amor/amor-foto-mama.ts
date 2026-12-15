import { text, type Template } from '../../../botones/templates/kit';
import { boton, duo, plena, TINTA } from '../_foto';

export default {
  order: 34,
  id: 'amor-foto-mama', name: 'Mamá en dos tintas', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s) => boton(s, TINTA, (round) => [
    plena(duo('#4a0d1f', '#ff9d8a')),
    text('mamá', { name: 'Mamá', font: 'Fraunces Variable', weight: 900, size: 21, spacing: -0.8, color: '#fff4e8', y: round ? 12 : 16, maxW: round ? 48 : 53 }),
  ]),
} satisfies Template;
