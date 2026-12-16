import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 7,
  id: 'ami-tomatodo-caminata', name: 'Caminata del domingo', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      text('XIMENA', { name: 'Nombre', font: 'Anton', size: 45, color: '#1f2b4d', x: -8, rot: -90, maxW: 106 }),
      text('caminata del domingo', { name: 'Grupo', font: 'Instrument Serif', size: 13, color: '#c3242f', x: 24, rot: -90, maxW: 106 }),
    ],
  }),
} satisfies AreaTemplate;
