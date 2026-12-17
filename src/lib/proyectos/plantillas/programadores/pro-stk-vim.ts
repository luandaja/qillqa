import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

// insignia de logro: el que sale de vim se la gana
export default {
  order: 40,
  id: 'pro-stk-vim', name: 'Logro: salí de vim', style: 'Gráfico', occasion: 'Programadores', also: ['Insignias y medallas'],
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      shape('escudo', 58, { name: 'Escudo', fill: '#1f2b4d' }),
      text('LOGRO', { name: 'Logro', font: 'JetBrains Mono', weight: 700, size: 3.6, spacing: 0.6, color: '#f3d23b', y: -17, maxW: 30 }),
      text(':q!', { name: 'Comando', font: 'JetBrains Mono', weight: 700, size: 13, color: '#f8f8f6', y: -7, maxW: 34 }),
      text('SALÍ DE VIM', { name: 'Frase', font: 'Anton', size: 7.4, color: '#f8f8f6', y: 3.6, maxW: 36 }),
      text('al primer\nintento', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.6, color: '#f3d23b', y: 12.6, maxW: 24 }),
    ],
  }),
} satisfies AreaTemplate;
