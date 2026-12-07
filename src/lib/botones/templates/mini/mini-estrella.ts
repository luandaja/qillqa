// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { asset, bg, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  // premio rápido para niños: estrella sobre azul
  id: 'mini-estrella', name: 'Estrella', style: 'Mini', occasion: 'Logros',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#2E3B7C', b: '#263269', tile: 8 }),
      layers: [asset('estrella', 38)],
  }),
};

export default plantilla;
