// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 6,
  // azul noche y coral: número grande, mes chico
  id: 'corazon-14-febrero', name: '14 de febrero', style: 'Corazón', occasion: 'San Valentín',
  fits: ['heart'],
  make: () => ({
      bg: bg({ a: '#2B2D42' }),
      layers: [
        text('14', { font: 'Abril Fatface', size: 21, color: '#F25F5C', y: 0 }),
        text('FEBRERO', { font: 'Bebas Neue', size: 6.5, spacing: 1.4, color: '#FFE0E0', y: 12 }),
      ],
  }),
};

export default plantilla;
