import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 7,
  id: 'cor-polo-chiriuchu', name: 'El chiriuchu', style: 'Tipográfico', occasion: 'Corpus Christi',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('chiriuchu', { name: 'Plato', font: 'Instrument Serif', size: 66, color: '#f3d23b', y: -98, maxW: 236 }),
      text('Cuy, gallina,\nchorizo, cecina,\nqueso, cancha,\ntorreja, cochayuyo,\nhuevera y rocoto.', { name: 'Lista', font: 'Space Grotesk Variable', weight: 700, size: 21, color: '#f8f8f6', y: -4, maxW: 236 }),
      text('Se come frío y con la mano.', { name: 'Nota', font: 'Space Grotesk Variable', weight: 700, size: 13, color: '#f3d23b', y: 84, maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
