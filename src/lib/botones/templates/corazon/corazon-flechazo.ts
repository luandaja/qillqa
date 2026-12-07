// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { asset, bg, type Template } from '../kit';

const plantilla: Template = {
  order: 5,
  // sin texto: el emoji del corazón flechado sobre rayos
  id: 'corazon-flechazo', name: 'Flechazo', style: 'Corazón', occasion: 'San Valentín',
  fits: ['heart'],
  make: () => ({
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFD6E0', b: '#FFC2D1', tile: 8 }),
      layers: [asset('corazon-flecha', 32, { y: -3 })],
  }),
};

export default plantilla;
