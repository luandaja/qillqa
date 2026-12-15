import { text, type Template } from '../../../botones/templates/kit';
import { boton, duo, plena, TINTA } from '../_foto';

// letra de ancho fijo: con el mismo largo, los renglones quedan alineados a la izquierda
export default {
  order: 43,
  id: 'fiesta-foto-ecografia', name: 'Ecografía en pantalla', style: 'Fotos', occasion: 'Baby shower',
  make: (s) => boton(s, TINTA, (round) => [
    plena(duo('#070907', '#8f978f', { contrast: 24 })),
    ...([['Paciente', 'BEBÉ QUISPE', -22], ['Semanas', '12 sem 3 d ', -18.2], ['Medida', 'LCC 58 mm  ', 17.4], ['Llegada', 'junio 2027 ', 21.2]] as const).map(([name, t, y]) =>
      text(t, { name, font: 'JetBrains Mono', weight: 700, size: 2.9, color: '#d9f2c4', y, x: round ? 0 : -13, maxW: round ? 28 : 24 })),
  ]),
} satisfies Template;
