// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { bg, photo, text, type Template } from '../kit';

const plantilla: Template = {
  order: 3,
  // la foto llena el corazón; el texto va abajo, donde aún hay ancho
  id: 'corazon-foto', name: 'Foto en corazón', style: 'Corazón', occasion: 'San Valentín',
  fits: ['heart'],
  make: () => ({
      bg: bg({ a: '#F6DBE3' }),
      layers: [
        photo(74, { name: 'Foto' }),
        text('TE AMO', { font: 'Archivo Black', size: 5, spacing: 1, color: '#FFFFFF', y: 12, shadowX: 0, shadowY: 0.4, shadowBlur: 1.2, shadowColor: '#000000' }),
      ],
  }),
};

export default plantilla;
