// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 5,
  // para el equipo de un evento: rojo y letra ancha
  id: 'mini-staff', name: 'Staff (mini)', style: 'Mini', occasion: 'Eventos',
  fits: ['round37', 'round25'],
  make: () => ({
      bg: bg({ a: '#D7263D' }),
      layers: [text('STAFF', { font: 'Rubik Mono One', size: 9.5, color: '#FFFFFF', y: 1.5 })],
  }),
};

export default plantilla;
