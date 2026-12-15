import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 8,
  id: 'ami-polo-pichanga', name: 'Pichanga de los jueves', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'polo', zone: 'espalda', base: '#b3202a',
  make: () => ({
    layers: [
      text('EL TANQUE', { name: 'Apodo', font: 'Bebas Neue', size: 58, spacing: 2, color: '#f8f8f6', y: -138, maxW: 262 }),
      text('9', { name: 'Número', font: 'Bebas Neue', size: 250, color: '#f8f8f6', y: 12, maxW: 250 }),
      text('PICHANGA DE LOS JUEVES', { name: 'Grupo', font: 'Bebas Neue', size: 26, spacing: 1.5, color: '#f8f8f6', y: 138, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
