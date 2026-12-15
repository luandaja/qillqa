import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 5,
  id: 'cru-polo-mayordomos', name: 'Los mayordomos', style: 'Tipográfico', occasion: 'Cruz Velacuy',
  product: 'polo', zone: 'espalda', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('Cruz Velacuy', { name: 'Fiesta', font: 'Instrument Serif', size: 50, color: '#161616', y: -150, maxW: 262 }),
      text('FAMILIA\nQUISPE', { name: 'Familia', font: 'Anton', size: 70, color: '#c3242f', y: -44, maxW: 262 }),
      text('2 y 3 de mayo, 2027', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 19, color: '#161616', y: 42, maxW: 250 }),
      text('la del ponche', { name: 'Quién', font: 'Instrument Serif', size: 44, color: '#c3242f', y: 98, maxW: 256 }),
    ],
  }),
} satisfies AreaTemplate;
