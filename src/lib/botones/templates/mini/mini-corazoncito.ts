// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { bg, shape, type Template } from '../kit';

const plantilla: Template = {
  order: 7,
  // un corazón liso: el botón más chico también enamora
  id: 'mini-corazoncito', name: 'Corazoncito', style: 'Mini', occasion: 'San Valentín',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#F6DBE3' }),
      layers: [shape('heart', 34, { y: 1, fill: '#B3124C', name: 'Corazón' })],
  }),
};

export default plantilla;
