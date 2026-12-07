// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 4,
  // una palabra corta y gruesa para regalar con el pedido
  id: 'mini-gracias', name: 'Gracias', style: 'Mini', occasion: 'Agradecimiento',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#F28C28' }),
      layers: [text('GRACIAS', { font: 'Anton', size: 14, spacing: 0.5, color: '#FFFFFF', y: 2 })],
  }),
};

export default plantilla;
