// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { asset, bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 7,
  // amarillo con estrellas y lila; los dos corazones arriba al centro
  id: 'corazon-amigas', name: 'Amigas por siempre', style: 'Corazón', occasion: 'Amistad',
  fits: ['heart'],
  make: () => ({
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#FFF1C1', b: '#FFD166', c: '#FFF1C1', tile: 9 }),
      layers: [
        asset('dos-corazones', 13, { y: -9 }),
        text('AMIGAS', { font: 'Titan One', size: 9, color: '#6A3E9E', y: 4 }),
        text('por siempre', { font: 'Caveat Variable', weight: 700, size: 6, color: '#6A3E9E', y: 12 }),
      ],
  }),
};

export default plantilla;
