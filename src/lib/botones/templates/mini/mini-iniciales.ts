// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // dos letras grandes; cámbialas por las tuyas
  id: 'mini-iniciales', name: 'Iniciales', style: 'Mini',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#18211D' }),
      layers: [text('AB', { font: 'Anton', size: 30, spacing: 1, color: '#F4CC2E', y: 4.5 })],
  }),
};

export default plantilla;
