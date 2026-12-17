import { text, type AreaTemplate } from '../../../botones/templates/kit';

// la misma noticia para todo el equipo; debajo, lo que hizo cada uno con eso
export default {
  order: 10,
  id: 'pro-polo-equipo', name: 'Lo escribió la IA', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('LO ESCRIBIÓ\nLA IA', { name: 'Frase', font: 'Anton', size: 64, color: '#f8f8f6', y: -88, maxW: 262 }),
      text('yo lo aprobé', { name: 'Quién', font: 'JetBrains Mono', weight: 700, size: 30, color: '#f3d23b', y: 14, maxW: 256 }),
      text('— piero', { name: 'Nombre', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f8f8f6', y: 64, maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
