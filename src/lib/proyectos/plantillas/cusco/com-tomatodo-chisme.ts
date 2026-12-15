import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 3,
  id: 'com-tomatodo-chisme', name: 'Es información', style: 'Tipográfico', occasion: 'Compadres y comadres',
  product: 'tomatodo', zone: 'frente', base: '#b9a5cf',
  make: () => ({
    layers: [
      text('No es chisme,', { name: 'Frase', font: 'Instrument Serif', size: 14.5, color: '#161616', y: -22, maxW: 70 }),
      text('ES INFOR-\nMACIÓN', { name: 'Remate', font: 'Anton', size: 21, color: '#161616', y: 6, maxW: 70 }),
      text('mi comadre', { name: 'Quién', font: 'Space Grotesk Variable', weight: 700, size: 9, color: '#161616', y: 38, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
