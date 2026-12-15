import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';

export default {
  order: 8,
  id: 'num-auto-cero', name: '0 a 100, algún día', style: 'Números', occasion: 'Números y récords',
  product: 'auto', zone: 'maletera', base: '#e9eaec',
  make: () => ({
    layers: [
      text('0–100', { name: 'Cifra', font: 'Anton', size: 47, color: VINYLS.negro, y: -15, maxW: 236 }),
      text('algún día', { name: 'Cuándo', font: 'Archivo Black', size: 29.5, color: VINYLS.rojo, y: 27, maxW: 200 }),
    ],
  }),
} satisfies AreaTemplate;
