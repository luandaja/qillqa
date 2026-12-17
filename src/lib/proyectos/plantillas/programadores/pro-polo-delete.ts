import { text, type AreaTemplate } from '../../../botones/templates/kit';

// la consulta que todos corrimos una vez
export default {
  order: 25,
  id: 'pro-polo-delete', name: 'DELETE sin WHERE', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('DELETE FROM\nclientes;', { name: 'Consulta', font: 'JetBrains Mono', weight: 700, size: 38, color: '#161616', x: -112, y: -44, maxW: 224, align: 'left' }),
      text('-- ¿y el WHERE?', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 22, color: '#c3242f', x: -112, y: 40, maxW: 224, align: 'left' }),
    ],
  }),
} satisfies AreaTemplate;
