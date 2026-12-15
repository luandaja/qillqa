import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 9,
  id: 'ami-auto-ruta', name: 'Lima a Máncora', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      text('LIMA', { name: 'Salida', font: 'Anton', size: 62, color: '#f8f8f6', x: -214, maxW: 130 }),
      shape('rect', 62, { name: 'Ruta 1', h: 5, x: -116, fill: '#f8f8f6' }),
      shape('rect', 34, { name: 'Ruta 2', h: 5, x: 62, fill: '#f8f8f6' }),
      text('km 1165', { name: 'Distancia', font: 'Space Grotesk Variable', weight: 700, size: 31, color: '#f3d23b', x: -20, maxW: 118 }),
      text('MÁNCORA', { name: 'Llegada', font: 'Anton', size: 62, color: '#f8f8f6', x: 186, maxW: 190 }),
    ],
  }),
} satisfies AreaTemplate;
