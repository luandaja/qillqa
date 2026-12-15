import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 3,
  id: 'pro-polo-commits', name: 'Ahora sí, final', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('git commit -m', { name: 'Comando', font: 'JetBrains Mono', weight: 700, size: 24, color: '#161616', y: -112, maxW: 232 }),
      text('«ahora sí»\n«ahora sí 2»\n«final»\n«final de verdad»\n«arregla el final»', { name: 'Mensajes', font: 'JetBrains Mono', weight: 700, size: 20, color: '#c3242f', y: -18, maxW: 232 }),
      text('viernes, 11:58 p. m.', { name: 'Hora', font: 'JetBrains Mono', weight: 700, size: 13, color: '#161616', y: 76, maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
