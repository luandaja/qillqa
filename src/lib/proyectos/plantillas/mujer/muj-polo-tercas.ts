import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 5,
  id: 'muj-polo-tercas', name: 'Larga línea de mujeres tercas', style: 'Tipográfico', occasion: 'Día de la Mujer',
  product: 'polo', zone: 'frente', base: '#d9c7a3',
  make: () => ({
    layers: [
      text('Rosa', { name: 'Nombre', font: 'Instrument Serif', size: 92, color: '#c3242f', y: -62, maxW: 236 }),
      text('1948', { name: 'Año', font: 'Space Grotesk Variable', weight: 700, size: 20, color: '#161616', y: -4, maxW: 120 }),
      text('de una larga línea\nde mujeres tercas', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 20, color: '#161616', y: 44, maxW: 236 }),
    ],
  }),
} satisfies AreaTemplate;
