// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { asset, bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 4,
  // degradado rosa; el lazo arriba entre los lóbulos y MAMÁ en el centro
  id: 'corazon-mama', name: 'Mamá (corazón)', style: 'Corazón', occasion: 'Día de la Madre',
  fits: ['heart'],
  make: () => ({
      bg: bg({ kind: 'gradient', a: '#FBD9DE', b: '#F39AB2', angle: 90 }),
      layers: [
        asset('corazon-lazo', 15, { y: -9 }),
        text('MAMÁ', { font: 'Titan One', size: 10, color: '#8E1846', y: 6 }),
        text('feliz día', { font: 'Caveat Variable', weight: 700, size: 6, color: '#8E1846', y: 14 }),
      ],
  }),
};

export default plantilla;
