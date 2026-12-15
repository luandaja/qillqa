import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 21,
  id: 'peru-auto-parachoques-perdido', name: 'No me sigas', style: 'Gráfico', occasion: 'Para el auto',
  product: 'auto', zone: 'parachoques', base: '#e9eaec',
  make: () => ({
    layers: [
      text('NO ME SIGAS,', { name: 'Frase', font: 'Anton', size: 35.06, color: '#161616', x: 0.86, y: -23.71, spacing: 1.72, maxW: 270.16 }),
      text('ESTOY PERDIDO', { name: 'Remate', font: 'Anton', size: 47.28, color: '#161616', x: 0.43, y: 21.27, spacing: 0.86, maxW: 270.16 }),
    ],
  }),
} satisfies AreaTemplate;
