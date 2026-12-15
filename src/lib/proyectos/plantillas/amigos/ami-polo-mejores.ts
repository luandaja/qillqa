import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 11,
  id: 'ami-polo-mejores', name: 'La mala influencia', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('LA MALA\nINFLUENCIA', { name: 'Quién', font: 'Anton', size: 62, color: '#f8f8f6', y: -40, maxW: 236 }),
      text('mejores amigas desde 2009', { name: 'Desde', font: 'Instrument Serif', size: 21, color: '#ef8fb1', y: 46, maxW: 230 }),
    ],
  }),
} satisfies AreaTemplate;
