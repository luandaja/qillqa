import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';

export default {
  order: 10,
  id: 'num-tomatodo-anio', name: 'Kilómetros del año', style: 'Números', occasion: 'Números y récords',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: ({ w }) => ({
    layers: [
      text('1240', { name: 'Kilómetros', font: 'Anton', size: 34, color: VINYLS.menta, y: -10, maxW: w - 4 }),
      text('km en 2026', { name: 'Año', font: 'Archivo Black', size: 10, color: VINYLS.blanco, y: 18, maxW: w - 6 }),
    ],
  }),
} satisfies AreaTemplate;
