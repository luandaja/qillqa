// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { asset, bg, type Template } from '../kit';

const plantilla: Template = {
  order: 1,
  // un emoji y nada más: se lee a 25 mm
  id: 'mini-feliz', name: 'Carita feliz', style: 'Mini',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#FFD23F' }),
      layers: [asset('feliz', 40)],
  }),
};

export default plantilla;
