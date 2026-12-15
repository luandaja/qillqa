import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const TIMON = 'M-33.44 0A33.44 33.44 0 1 1 33.44 0A33.44 33.44 0 1 1-33.44 0ZM-26.75 0A26.75 26.75 0 1 0 26.75 0A26.75 26.75 0 1 0-26.75 0ZM-8.03 0A8.03 8.03 0 1 1 8.03 0A8.03 8.03 0 1 1-8.03 0ZM-28.76-2.68L-4.82-4.42L-4.82 5.62L-28.76 6.69ZM28.76 6.69L4.82 5.62L4.82-4.42L28.76-2.68ZM-4.41 4.01L4.41 4.01L5.35 28.76L-5.35 28.76Z';

export default {
  order: 22,
  id: 'peru-auto-tomatodo-volante', name: 'Al volante', style: 'Gráfico', occasion: 'Para el auto',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      text('AL VOLANTE', { name: 'Frase', font: 'Bebas Neue', size: 11.54, color: '#b9bcc1', x: 1.33, y: -42.24, spacing: 2.66, maxW: 65.4 }),
      drawing(TIMON, [66.88, 66.88], { name: 'Timón', y: -0.42, fill: '#b9bcc1' }),
      text('Don Lucho', { name: 'Nombre', font: 'Archivo Black', size: 12.4, color: '#f8f8f6', y: 43.63, maxW: 71.7 }),
    ],
  }),
} satisfies AreaTemplate;
