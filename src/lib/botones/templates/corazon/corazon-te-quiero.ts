// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { bg, text, type Template } from '../kit';

const plantilla: Template = {
  order: 1,
  // rosa empolvado con lunares; un solo guiño manuscrito
  id: 'corazon-te-quiero', name: 'Te quiero mucho', style: 'Corazón', occasion: 'San Valentín',
  fits: ['heart'],
  make: () => ({
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#F8D3DE', b: '#F2B4C6', tile: 6 }),
      layers: [
        text('te quiero', { font: 'Pacifico', size: 11, color: '#B3124C', y: -3 }),
        text('MUCHO', { font: 'Archivo Black', size: 4.4, spacing: 1.1, color: '#B3124C', y: 9 }),
      ],
  }),
};

export default plantilla;
