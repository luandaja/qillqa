import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const GORRITOS = 'M-241-29.48L-213 42.81L-269 42.81ZM-250.52-33.29A9.52 9.52 0 1 1-231.48-33.29A9.52 9.52 0 1 1-250.52-33.29ZM241-29.48L269 42.81L213 42.81ZM231.48-33.29A9.52 9.52 0 1 1 250.52-33.29A9.52 9.52 0 1 1 231.48-33.29Z';

export default {
  order: 8,
  id: 'fiesta-auto-cumpleanero', name: 'Cumpleañero a bordo', style: 'Gráfico', occasion: 'Cumpleaños',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(GORRITOS, [538, 85.62], { name: 'Gorritos', y: -3.81, fill: '#f8f8f6' }),
      text('CUMPLEAÑERO A BORDO', { name: 'Letrero', font: 'Anton', size: 44.79, color: '#f8f8f6', y: 3.97, maxW: 390.1 }),
    ],
  }),
} satisfies AreaTemplate;
