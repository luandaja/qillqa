import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'com-polo-comadre', name: 'Comadres', style: 'Tipográfico', occasion: 'Compadres y comadres',
  product: 'polo', zone: 'frente', base: '#e9b9c4',
  make: () => ({
    layers: [
      text('comadres', { name: 'Palabra', font: 'Instrument Serif', size: 74, color: '#1f2b4d', y: -66, maxW: 236 }),
      text('desde tercero de primaria', { name: 'Desde', font: 'Space Grotesk Variable', weight: 700, size: 17, color: '#1f2b4d', y: -20, maxW: 226 }),
      text('MARCELA', { name: 'Nombre', font: 'Anton', size: 66, color: '#c3242f', y: 48, maxW: 230 }),
    ],
  }),
} satisfies AreaTemplate;
