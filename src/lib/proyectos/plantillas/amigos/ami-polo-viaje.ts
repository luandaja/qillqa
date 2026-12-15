import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'ami-polo-viaje', name: 'Polo del viaje', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'polo', zone: 'espalda', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('Ausangate', { name: 'Destino', font: 'Instrument Serif', size: 96, color: '#f8f8f6', y: -112, maxW: 262 }),
      text('Día 1: subir.\nDía 2: seguir subiendo.\nDía 3: negar que se acaba.', { name: 'Itinerario', font: 'Space Grotesk Variable', weight: 700, size: 16.5, color: '#f8f8f6', y: -28, maxW: 250 }),
      text('LA QUE MANEJA', { name: 'Quién', font: 'Anton', size: 56, color: '#f3d23b', y: 78, maxW: 262 }),
    ],
  }),
} satisfies AreaTemplate;
