// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // rojo pleno y dos líneas apiladas al centro, donde el corazón es más ancho
  id: 'corazon-mi-persona', name: 'Mi persona favorita', style: 'Corazón', occasion: 'San Valentín',
  fits: ['heart'],
  make: () => ({
      bg: bg({ a: '#D7263D' }),
      layers: [
        text('MI PERSONA', { font: 'Anton', size: 8.5, spacing: 0.6, color: '#FFFFFF', y: -7 }),
        text('FAVORITA', { font: 'Anton', size: 11.5, spacing: 0.4, color: '#FFE3E8', y: 5 }),
      ],
  }),
};

export default plantilla;
