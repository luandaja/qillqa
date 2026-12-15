import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 36,
  id: 'amor-auto-maletera-novios', name: 'Recién casados, en la maletera', style: 'Tipográfico', occasion: 'Boda',
  product: 'auto', zone: 'maletera', base: '#e9eaec',
  make: () => ({
    layers: [
      text('recién casados', { name: 'Frase', font: 'Instrument Serif', size: 46, color: '#161616', y: -14, maxW: 252 }),
      text('12.06.27', { name: 'Fecha', font: 'Archivo Black', size: 29, color: '#161616', y: 27, maxW: 200 }),
    ],
  }),
} satisfies AreaTemplate;
