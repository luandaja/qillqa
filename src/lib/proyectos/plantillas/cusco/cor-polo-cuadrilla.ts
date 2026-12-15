import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 9,
  id: 'cor-polo-cuadrilla', name: 'La cuadrilla', style: 'Tipográfico', occasion: 'Corpus Christi',
  product: 'polo', zone: 'espalda', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('CARGADORES', { name: 'Palabra', font: 'Anton', size: 36, color: '#f3d23b', y: -154, maxW: 262 }),
      text('San\nCristóbal', { name: 'Imagen', font: 'Instrument Serif', size: 74, color: '#f8f8f6', y: -48, maxW: 262 }),
      text('Corpus Christi, Cusco 2027', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 17, color: '#f8f8f6', y: 44, maxW: 256 }),
      text('Rodrigo', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 36, color: '#f3d23b', y: 96, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
