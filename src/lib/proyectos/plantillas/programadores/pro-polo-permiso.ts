import { text, type AreaTemplate } from '../../../botones/templates/kit';

// la pregunta de siempre, con sus tres opciones; el comando es lo que se cambia
const L = -126, W = 252;
export default {
  order: 13,
  id: 'pro-polo-permiso', name: '¿Me dejas ejecutar ls?', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('¿Me dejas ejecutar esto?', { name: 'Pregunta', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f8f8f6', x: L, y: -140, maxW: W, align: 'left' }),
      text('$ ls', { name: 'Comando', font: 'JetBrains Mono', weight: 700, size: 84, color: '#f3d23b', x: L, y: -70, maxW: W, align: 'left' }),
      text('› 1. sí\n  2. sí, no preguntes más\n  3. no', { name: 'Opciones', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f8f8f6', x: L, y: 26, maxW: W, align: 'left' }),
      text('// por quinta vez hoy', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f3d23b', x: L, y: 112, maxW: W, align: 'left' }),
    ],
  }),
} satisfies AreaTemplate;
