import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 9,
  id: 'ami-auto-ruta', name: 'Cusco a Quillabamba', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      text('CUSCO', { name: 'Salida', font: 'Anton', size: 52, color: '#f8f8f6', x: -222, maxW: 130 }),
      shape('rect', 62, { name: 'Ruta 1', h: 5, x: -116, fill: '#f8f8f6' }),
      shape('rect', 34, { name: 'Ruta 2', h: 5, x: 62, fill: '#f8f8f6' }),
      text('4316 m', { name: 'Distancia', font: 'Space Grotesk Variable', weight: 700, size: 31, color: '#f3d23b', x: -20, maxW: 118 }),
      text('QUILLABAMBA', { name: 'Llegada', font: 'Anton', size: 52, color: '#f8f8f6', x: 186, maxW: 190 }),
    ],
  }),
} satisfies AreaTemplate;
