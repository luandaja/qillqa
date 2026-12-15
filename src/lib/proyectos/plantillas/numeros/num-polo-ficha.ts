import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';
import { filas } from './_panel';

export default {
  order: 2,
  id: 'num-polo-ficha', name: 'Ficha técnica de quien lo usa', style: 'Números', occasion: 'Números y récords',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('FICHA TÉCNICA', { name: 'Título', font: 'Archivo Black', size: 26, color: VINYLS.rojo, y: -74, maxW: 226 }),
      ...filas([
        { rotulo: 'Modelo', valor: '1994' }, { rotulo: 'Motor', valor: '2 piernas' }, { rotulo: 'Combustible', valor: 'chicharrón' },
        { rotulo: '0 a 10 km', valor: '58 min' }, { rotulo: 'Frenos', valor: 'no tiene' },
      ], { y: -38, alto: 28, w: 226, rotulo: 13.5, valor: 15, ink: VINYLS.marino, raya: 2 }),
      shape('rect', 226, { name: 'Cierre', h: 2, y: 88, fill: VINYLS.marino }),
    ],
  }),
} satisfies AreaTemplate;
