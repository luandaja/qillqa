import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 35,
  id: 'fam-auto-baja-nombres', name: 'Los que vamos atrás', style: 'Tipográfico', occasion: 'Para el auto',
  product: 'auto', zone: 'baja', base: '#25282d',
  make: () => ({
    layers: [
      ...['XIMENA', 'PIERO', 'AMARU'].map((n, i) => text(n, { name: `Nombre ${i + 1}`, font: 'Anton', size: 30, spacing: 1, color: '#f8f8f6', y: -32 + i * 33, maxW: 104 })),
    ],
  }),
} satisfies AreaTemplate;
