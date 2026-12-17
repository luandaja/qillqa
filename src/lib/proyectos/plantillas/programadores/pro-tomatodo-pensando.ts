import { text, type AreaTemplate } from '../../../botones/templates/kit';

// lo que hace uno mientras el agente piensa
export default {
  order: 22,
  id: 'pro-tomatodo-pensando', name: 'Pensando…', style: 'Tipográfico', occasion: 'Programadores',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      text('pensando…', { name: 'Estado', font: 'JetBrains Mono', weight: 700, size: 12.4, color: '#f8f8f6', y: -22, maxW: 72 }),
      text('(4 min 12 s)', { name: 'Tiempo', font: 'JetBrains Mono', weight: 700, size: 9.6, color: '#f8f8f6', y: -7, maxW: 72 }),
      text('// y yo\n// tomo agua', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 9.6, color: '#f3d23b', y: 22, maxW: 72 }),
    ],
  }),
} satisfies AreaTemplate;
