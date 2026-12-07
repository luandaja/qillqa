// mini: pensadas para los botones chicos (25 y 37 mm): una idea, en grande. Se escriben a 58 y el motor las achica.
import { arc, asset, bg, type Template } from '../kit';

const plantilla: Template = {
  order: 6,
  // la llama al centro y CUSCO en arco abajo, en letra grande
  id: 'mini-llama', name: 'Llamita del Cusco', style: 'Mini', occasion: 'Día del Cusco',
  fits: ['round37', 'round25'],
  make: (s) => ({
      bg: bg({ a: '#3A9B48' }),
      layers: [
        asset('llama', 32, { y: -4 }),
        arc(s, 'CUSCO', 'bottom', { font: 'Archivo Black', size: 7.5, spacing: 0.8, color: '#FFFFFF' }),
      ],
  }),
};

export default plantilla;
