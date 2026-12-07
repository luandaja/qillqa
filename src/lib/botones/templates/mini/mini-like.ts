// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { asset, bg, type Template } from '../kit';

const plantilla: Template = {
  order: 3,
  // pulgar blanco sobre azul
  id: 'mini-like', name: 'Like', style: 'Mini', occasion: 'Memes',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#2E6BD9' }),
      layers: [asset('like', 34, { tint: '#FFFFFF', y: -1 })],
  }),
};

export default plantilla;
