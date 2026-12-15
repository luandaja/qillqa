import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 11,
  id: 'vir-polo-danza', name: 'La danza', style: 'Tipográfico', occasion: 'Virgen del Carmen',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('Paucartambo', { name: 'Pueblo', font: 'Instrument Serif', size: 46, color: '#f8f8f6', y: -152, maxW: 262 }),
      text('SAQRA', { name: 'Danza', font: 'Anton', size: 104, color: '#f3d23b', y: -58, maxW: 262 }),
      text('15 al 18 de julio', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 20, color: '#f8f8f6', y: 20, maxW: 250 }),
      text('Milagros', { name: 'Nombre', font: 'Instrument Serif', size: 52, color: '#f8f8f6', y: 84, maxW: 256 }),
    ],
  }),
} satisfies AreaTemplate;
