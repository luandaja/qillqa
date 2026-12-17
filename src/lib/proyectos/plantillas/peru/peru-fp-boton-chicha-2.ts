import { arco, boton, text, type Layer } from '../_taller/_b';
// cartel chicha de carretera: papel negro y tintas planas; la letra llena el redondo y se aprieta
const R = '#df2430';
export default { order: 10, id: 'peru-fp-boton-chicha-2', name: 'Arriba Perú, causa', style: 'Chicha', occasion: 'Fiestas Patrias',
  make: (s: any) => boton(s, '#141012', () => [
    arco('ARRIBA', 40, 'arriba', { name: 'Frase', font: 'Anton', size: 14.4, spacing: 0.6, color: '#f4589b', maxW: 41, shadowX: 0.8, shadowY: 0.9, shadowBlur: 0, shadowColor: R }, 24.4),
    text('PERÚ', { name: 'Palabra', font: 'Bungee', size: 23, color: '#fbf6ea', y: 6.2, maxW: 51, outline: 0.65, outlineColor: R, shadowX: 1, shadowY: 1.2, shadowBlur: 0, shadowColor: R }),
    text('causa', { name: 'Remate', font: 'Pacifico', size: 8.6, color: '#c9e23a', x: 0.6, y: 19.4, rot: -5, maxW: 26 }),
  ] as Layer[]) };
