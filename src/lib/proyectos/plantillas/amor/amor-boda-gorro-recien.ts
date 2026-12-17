import { text } from '../_taller/_b';
const F = { font: 'DM Serif Display', color: '#f6ecd6', maxW: 90 };
export default { order: 16, id: 'amor-boda-gorro-recien', name: 'Recién casada', style: 'Tipográfico', occasion: 'Boda', product: 'gorro', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({ layers: [text('recién', { ...F, name: 'Frase 1', size: 30, y: -10 }), text('casada', { ...F, name: 'Frase 2', size: 27.4, x: -0.4, y: 12.2 })] }) };
