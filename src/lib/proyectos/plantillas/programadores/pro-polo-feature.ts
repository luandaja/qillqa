import { text, type AreaTemplate } from '../../../botones/templates/kit';

// chico, en el pecho, como quien no quiere la cosa
export default {
  order: 27,
  id: 'pro-polo-feature', name: 'No es un bug', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      text('no es\nun bug,', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 14, color: '#f8f8f6', y: -14, maxW: 80 }),
      text('es una\nfeature', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 14, color: '#f3d23b', y: 20, maxW: 80 }),
    ],
  }),
} satisfies AreaTemplate;
