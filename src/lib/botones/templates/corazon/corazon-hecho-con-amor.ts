// corazon: solo para el molde de corazón (57 × 52). El contenido va al centro y un poco arriba, donde es más ancho;
// la muesca de arriba y la punta de abajo recortan: nada importante cerca de ellas.
import { bg, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  // para quien vende lo que hace: crudo, tinta café y un corazón rojo
  id: 'corazon-hecho-con-amor', name: 'Hecho con amor', style: 'Corazón',
  fits: ['heart'],
  make: () => ({
      bg: bg({ a: '#F5EFE6' }),
      layers: [
        text('hecho con', { font: 'Caveat Variable', weight: 700, size: 7.5, color: '#3E2C23', y: -9 }),
        shape('heart', 11, { y: 1, fill: '#C8102E', name: 'Corazón' }),
        text('EN CUSCO', { font: 'Archivo Black', size: 3.8, spacing: 0.6, color: '#3E2C23', y: 10.5 }),
      ],
  }),
};

export default plantilla;
